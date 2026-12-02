const allowedSubjects = new Set([
  "earrings",
  "necklaces",
  "bracelets",
  "gifts",
  "delivery",
  "other",
]);

function isValidText(value, maximumLength) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.trim().length <= maximumLength
  );
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Contact details are required." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const subject =
    typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const errors = {};

  if (!isValidText(name, 100)) {
    errors.name = "Enter your name (up to 100 characters).";
  }
  if (
    !isValidText(email, 254) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = "Enter a valid email address.";
  }
  if (
    phone &&
    (phone.length > 30 ||
      phone.replace(/\D/g, "").length < 7 ||
      !/^[+]?[\d\s()-]{7,30}$/.test(phone))
  ) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!allowedSubjects.has(subject)) {
    errors.subject = "Choose a valid enquiry topic.";
  }
  if (!isValidText(message, 1000)) {
    errors.message = "Enter a message (up to 1,000 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return Response.json(
      { error: "Please correct the highlighted contact details.", fields: errors },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ ok: true, delivery: "local" }, { status: 202 });
  }

  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL;
  if (!from || !to) {
    return Response.json(
      {
        error:
          "Contact email delivery is not configured. Set RESEND_FROM_EMAIL and CONTACT_EMAIL.",
      },
      { status: 503 },
    );
  }

  let response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Rupayon Jewellery enquiry: ${subject}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          phone ? `Phone: ${phone}` : "",
          `Topic: ${subject}`,
          "",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Could not reach Resend for a contact enquiry.", error);
    return Response.json(
      { error: "We could not send your enquiry right now. Please try again." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Resend rejected a contact enquiry.", {
      status: response.status,
    });
    return Response.json(
      { error: "We could not send your enquiry right now. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, delivery: "email" }, { status: 201 });
}
