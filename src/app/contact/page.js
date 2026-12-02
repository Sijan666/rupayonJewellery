import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { siteConfig, createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Contact Rupayon",
  "Contact Rupayon Jewellery using the configured email or WhatsApp channel.",
);

export default function ContactPage() {
  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}`
    : null;

  return (
    <section className="py-14 sm:py-20">
      <div className="site-container">
        <div className="mx-auto max-w-3xl rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 shadow-peony-sm sm:p-10">
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Get in touch
          </p>
          <h1 className="mt-3 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
            We’d love to hear from you.
          </h1>
          <p className="mt-4 font-sans text-body-md leading-relaxed text-on-surface-variant">
            For product questions, use the contact channels configured for this
            store. Product descriptions and policies are also available on each
            product page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {siteConfig.supportEmail ? (
              <Button as="a" href={`mailto:${siteConfig.supportEmail}`}>
                <Icon className="size-4" name="message" />
                Email us
              </Button>
            ) : null}
            {whatsappUrl ? (
              <Button
                as="a"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
                variant="secondary"
              >
                WhatsApp
              </Button>
            ) : null}
            <Button as={Link} href="/track-order" variant="ghost">
              Track an order
            </Button>
          </div>
          {!siteConfig.supportEmail && !whatsappUrl ? (
            <p className="mt-6 rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 font-sans text-body-sm text-on-surface-variant">
              Contact channels are not configured yet. Set{" "}
              <code>NEXT_PUBLIC_CONTACT_EMAIL</code> or{" "}
              <code>NEXT_PUBLIC_WHATSAPP_NUMBER</code> to publish one.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
