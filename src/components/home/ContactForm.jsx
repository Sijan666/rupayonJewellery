"use client";

import { useState } from "react";

const fieldClassName =
  "mt-2 w-full rounded-sm border border-outline-variant/70 bg-surface px-4 py-3 font-sans text-body-md text-on-surface outline-none transition-colors placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/15";

export function ContactForm() {
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setFormMessage(
      "This form is a frontend preview and is not connected yet. Your message has not been sent.",
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
            htmlFor="contact-name"
          >
            Your name
          </label>
          <input
            autoComplete="name"
            className={fieldClassName}
            id="contact-name"
            name="name"
            placeholder="Full name"
            required
          />
        </div>
        <div>
          <label
            className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
            htmlFor="contact-email"
          >
            Email address
          </label>
          <input
            autoComplete="email"
            className={fieldClassName}
            id="contact-email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
            htmlFor="contact-phone"
          >
            Phone number <span className="font-normal normal-case">(optional)</span>
          </label>
          <input
            autoComplete="tel"
            className={fieldClassName}
            id="contact-phone"
            name="phone"
            placeholder="+880"
            type="tel"
          />
        </div>
        <div>
          <label
            className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
            htmlFor="contact-subject"
          >
            I’m interested in
          </label>
          <select
            className={fieldClassName}
            defaultValue=""
            id="contact-subject"
            name="subject"
            required
          >
            <option disabled value="">
              Choose a topic
            </option>
            <option value="earrings">Earrings & jhumkas</option>
            <option value="necklaces">Necklaces & statement pieces</option>
            <option value="bracelets">Bangles & bracelets</option>
            <option value="gifts">Gifting & styling</option>
            <option value="delivery">Delivery and order information</option>
            <option value="other">Something else</option>
          </select>
        </div>
      </div>

      <div>
        <label
          className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
          htmlFor="contact-message"
        >
          Your message
        </label>
        <textarea
          className={`${fieldClassName} min-h-36 resize-y`}
          id="contact-message"
          maxLength={1000}
          name="message"
          placeholder="Tell us what you’re looking for..."
          required
          rows={5}
        />
      </div>

      <div
        className="rounded-sm border border-primary-container/35 bg-surface-container-low px-4 py-3 font-sans text-body-sm leading-relaxed text-on-surface-variant"
        role="note"
      >
        This contact form is a frontend preview. Message delivery will be
        connected separately.
      </div>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#0B2B26] px-6 font-sans text-label-md font-semibold uppercase tracking-[0.12em] text-primary-fixed transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          type="submit"
        >
          Send an enquiry
          <span aria-hidden="true">→</span>
        </button>
        <p
          aria-live="polite"
          className="max-w-sm font-sans text-body-sm text-on-surface-variant"
          role={formMessage ? "status" : undefined}
        >
          {formMessage}
        </p>
      </div>
    </form>
  );
}
