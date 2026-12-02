import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { siteConfig, createPageMetadata } from "@/constants/site";
import { formatPrice } from "@/lib/utils";

export const metadata = createPageMetadata(
  "Contact Rupayon",
  "Contact Rupayon Jewellery by WhatsApp or email for order and product support.",
);

const supportTopics = [
  {
    icon: "package",
    title: "Order & Dispatch Status",
    description:
      "Track saved orders anytime using your RUP order ID or phone number, or message us on WhatsApp with your reference.",
  },
  {
    icon: "truck",
    title: "Delivery & Gift Box",
    description: `Inside Dhaka delivery takes 24–48 hours (${formatPrice(siteConfig.deliveryCharges.insideDhaka)}) and Outside Dhaka takes 2–4 days (${formatPrice(siteConfig.deliveryCharges.outsideDhaka)}).`,
  },
  {
    icon: "verified",
    title: "Product & Return Policy",
    description:
      "Warranty, return terms, dimensions, and shipping details are listed on every individual product page.",
  },
];

export default function ContactPage() {
  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}`
    : null;
  const formattedWhatsapp = siteConfig.whatsappNumber.startsWith("880")
    ? `+${siteConfig.whatsappNumber.slice(0, 3)} ${siteConfig.whatsappNumber.slice(3, 7)}-${siteConfig.whatsappNumber.slice(7)}`
    : siteConfig.whatsappNumber;

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="site-container space-y-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 shadow-peony-sm sm:p-10">
          <Badge className="mb-4" variant="soft">
            <Icon className="size-3.5" name="support" />
            <span>Get in touch</span>
          </Badge>
          <h1 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
            We’d love to hear from you.
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-body-md leading-relaxed text-on-surface-variant">
            Have a question about sizing, gift wrapping, or an existing order?
            Reach out directly via WhatsApp or email—we’re happy to help.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {whatsappUrl ? (
              <a
                className="group flex items-start gap-3.5 rounded-2xl border border-outline-variant/75 bg-surface-container-low/60 p-4 transition hover:border-primary/50 hover:bg-surface-container-low"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lavender-light text-lavender">
                  <Icon className="size-5" name="message" />
                </span>
                <span className="min-w-0">
                  <span className="block font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    WhatsApp Order &amp; Support
                  </span>
                  <span className="mt-0.5 block font-display text-base font-semibold text-on-surface group-hover:text-primary">
                    {formattedWhatsapp}
                  </span>
                </span>
              </a>
            ) : null}

            {siteConfig.supportEmail ? (
              <a
                className="group flex items-start gap-3.5 rounded-2xl border border-outline-variant/75 bg-surface-container-low/60 p-4 transition hover:border-primary/50 hover:bg-surface-container-low"
                href={`mailto:${siteConfig.supportEmail}`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-primary">
                  <Icon className="size-5" name="sparkles" />
                </span>
                <span className="min-w-0">
                  <span className="block font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    Email Support
                  </span>
                  <span className="mt-0.5 block truncate font-display text-base font-semibold text-on-surface group-hover:text-primary">
                    {siteConfig.supportEmail}
                  </span>
                </span>
              </a>
            ) : null}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {whatsappUrl ? (
              <Button
                as="a"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
                variant="lavender"
              >
                <Icon className="size-4" name="message" />
                <span>Chat on WhatsApp</span>
              </Button>
            ) : null}
            {siteConfig.supportEmail ? (
              <Button as="a" href={`mailto:${siteConfig.supportEmail}`}>
                <span>Email us</span>
                <Icon className="size-4" name="arrowRight" />
              </Button>
            ) : null}
            <Button as={Link} href="/track-order" variant="outline">
              Track an order
            </Button>
          </div>
        </div>

        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-3">
          {supportTopics.map((topic, index) => (
            <article
              className="rounded-3xl border border-outline-variant/75 bg-surface-container-lowest p-6 shadow-peony-sm"
              key={topic.title}
            >
              <span
                className={`mb-4 flex size-10 items-center justify-center rounded-full ${
                  index % 2 === 0
                    ? "bg-primary-fixed text-primary"
                    : "bg-lavender-light text-lavender"
                }`}
              >
                <Icon className="size-5" name={topic.icon} />
              </span>
              <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                {topic.title}
              </h2>
              <p className="mt-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
                {topic.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
