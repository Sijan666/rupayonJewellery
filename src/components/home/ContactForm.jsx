"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/constants/site";

export function ContactForm() {
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setFormMessage("");
    setFormError("");
    setIsSubmitting(true);

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "We could not send your enquiry.");
      }

      setFormMessage(
        `Thank you${name ? `, ${name}` : ""}! Your bespoke enquiry has been received by our Banani studio team.`,
      );
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "We could not send your enquiry. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello Rupayon Jewellery!${name ? ` I'm ${name}.` : ""}${subject ? ` Topic: ${subject}.` : ""}${message ? ` ${message}` : ""}`,
  )}`;

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField htmlFor="contact-name" label="Your name">
          <input
            autoComplete="name"
            className={inputClassName}
            id="contact-name"
            name="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Full name"
            required
            value={name}
          />
        </FormField>

        <FormField htmlFor="contact-email" label="Email address">
          <input
            autoComplete="email"
            className={inputClassName}
            id="contact-email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField htmlFor="contact-phone" label="Phone number" optional>
          <input
            autoComplete="tel"
            className={inputClassName}
            id="contact-phone"
            name="phone"
            placeholder="+880"
            type="tel"
          />
        </FormField>

        <FormField htmlFor="contact-subject" label="I’m interested in">
          <select
            className={inputClassName}
            id="contact-subject"
            name="subject"
            onChange={(event) => setSubject(event.target.value)}
            required
            value={subject}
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
        </FormField>
      </div>

      <FormField htmlFor="contact-message" label="Your message">
        <textarea
          className={`${inputClassName} min-h-32 resize-y`}
          id="contact-message"
          maxLength={1000}
          name="message"
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us about your outfit, favourite colours, or gifting occasion..."
          required
          rows={4}
          value={message}
        />
      </FormField>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button disabled={isSubmitting} size="lg" type="submit">
          <span>{isSubmitting ? "Sending enquiry…" : "Send an enquiry"}</span>
          <Icon className="size-4" name="arrowRight" />
        </Button>

        {siteConfig.whatsappNumber ? (
          <Button
            as="a"
            href={whatsappUrl}
            rel="noopener noreferrer"
            size="lg"
            target="_blank"
            variant="lavender"
          >
            <Icon className="size-4" name="message" />
            <span>Chat on WhatsApp</span>
          </Button>
        ) : null}
      </div>

      {formError ? (
        <p
          aria-live="assertive"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 font-sans text-body-sm font-medium text-red-900"
          role="alert"
        >
          {formError}
        </p>
      ) : null}

      {formMessage ? (
        <p
          aria-live="polite"
          className="rounded-xl border border-primary/25 bg-primary-fixed/60 px-4 py-3 font-sans text-body-sm font-medium text-on-surface"
          role="status"
        >
          {formMessage}
        </p>
      ) : null}
    </form>
  );
}
