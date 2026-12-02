import { randomUUID } from "node:crypto";
import { fetchJewelleryProducts } from "@/lib/dummyjson";
import { siteConfig } from "@/constants/site";

const paymentMethods = {
  cod: "Cash on Delivery",
  bkash: "bKash",
  nagad: "Nagad",
};

const deliveryLabels = {
  insideDhaka: "Inside Dhaka (24–48 hrs)",
  outsideDhaka: "Outside Dhaka (2–4 days)",
};

function isValidText(value, minimumLength, maximumLength) {
  return (
    typeof value === "string" &&
    value.trim().length >= minimumLength &&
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
    return Response.json({ error: "Order details are required." }, { status: 400 });
  }

  let products;
  try {
    products = await fetchJewelleryProducts();
  } catch (error) {
    console.error("Could not load products while validating an order.", error);
    return Response.json(
      { error: "The jewellery catalogue is temporarily unavailable." },
      { status: 502 },
    );
  }

  const customer = payload.customer;
  const errors = {};

  if (
    !customer ||
    typeof customer !== "object" ||
    !isValidText(customer.name, 2, 100)
  ) {
    errors.name = "Enter your full name (2–100 characters).";
  }
  if (
    !customer ||
    typeof customer !== "object" ||
    typeof customer.phone !== "string" ||
    !/^[+]?[\d\s()-]{7,30}$/.test(customer.phone.trim())
  ) {
    errors.phone = "Enter a valid phone number.";
  }
  if (
    customer?.email &&
    (typeof customer.email !== "string" ||
      customer.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim()))
  ) {
    errors.email = "Enter a valid email address.";
  }
  if (!customer || !isValidText(customer.address, 8, 500)) {
    errors.address = "Enter a delivery address (8–500 characters).";
  }
  if (!Array.isArray(payload.items) || payload.items.length < 1 || payload.items.length > 50) {
    errors.items = "An order must contain between 1 and 50 items.";
  }
  if (!Object.hasOwn(deliveryLabels, payload.deliveryZone)) {
    errors.deliveryZone = "Choose a valid delivery zone.";
  }
  if (!Object.hasOwn(paymentMethods, payload.paymentMethod)) {
    errors.paymentMethod = "Choose a valid payment method.";
  }
  if (typeof payload.giftWrap !== "boolean") {
    errors.giftWrap = "Choose whether to add gift wrapping.";
  }
  if (
    payload.giftNote !== undefined &&
    (typeof payload.giftNote !== "string" || payload.giftNote.length > 300)
  ) {
    errors.giftNote = "Gift notes must be 300 characters or fewer.";
  }

  const validatedItems = [];
  const requestedBySlug = new Map();
  if (Array.isArray(payload.items)) {
    for (const item of payload.items) {
      if (!item || typeof item !== "object") {
        errors.items = "Order items must be valid products.";
        break;
      }

      const product = products.find((candidate) => candidate.slug === item.slug);
      const nextRequestedQuantity = product
        ? (requestedBySlug.get(product.slug) || 0) + (Number.isInteger(item.quantity) ? item.quantity : 0)
        : 0;
      if (
        !product ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        nextRequestedQuantity > product.stock
      ) {
        errors.items = "Order items must use available products and quantities.";
        break;
      }
      requestedBySlug.set(product.slug, nextRequestedQuantity);

      const finish = item.finish || product.finishes?.[0] || "Standard";
      if (product.finishes?.length && !product.finishes.includes(finish)) {
        errors.items = "Choose a valid product finish.";
        break;
      }

      validatedItems.push({
        slug: product.slug,
        title: product.title,
        finish,
        quantity: item.quantity,
        price: product.price,
        image: product.image,
      });
    }
  }

  if (Object.keys(errors).length > 0) {
    return Response.json(
      { error: "Please correct the highlighted order details.", fields: errors },
      { status: 400 },
    );
  }

  const subtotal = validatedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const deliveryFee =
    subtotal >= siteConfig.freeDeliveryThreshold
      ? 0
      : siteConfig.deliveryCharges[payload.deliveryZone];
  const giftWrapFee =
    payload.giftWrap && subtotal < siteConfig.freeDeliveryThreshold ? 80 : 0;
  const now = new Date().toISOString();
  const order = {
    orderId: `RUP-${new Date(now).getFullYear()}-${randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`,
    createdAt: now,
    updatedAt: now,
    status: "received",
    statusHistory: [{ status: "received", timestamp: now }],
    customer: {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      email: customer.email?.trim() || "",
      address: customer.address.trim(),
    },
    name: customer.name.trim(),
    phone: customer.phone.trim(),
    address: customer.address.trim(),
    deliveryZone: payload.deliveryZone,
    deliveryLabel: deliveryLabels[payload.deliveryZone],
    paymentMethod: payload.paymentMethod,
    paymentLabel: paymentMethods[payload.paymentMethod],
    giftWrap: payload.giftWrap,
    giftNote: payload.giftNote?.trim() || "",
    items: validatedItems,
    subtotal,
    deliveryFee,
    giftWrapFee,
    total: subtotal + deliveryFee + giftWrapFee,
    itemCount: validatedItems.reduce((count, item) => count + item.quantity, 0),
  };

  return Response.json({ ok: true, persistence: "browser-local", order }, { status: 201 });
}
