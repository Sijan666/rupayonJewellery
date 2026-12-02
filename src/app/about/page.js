import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { createPageMetadata, siteConfig } from "@/constants/site";
import { formatPrice } from "@/lib/utils";

export const metadata = createPageMetadata(
  "About Rupayon",
  "Learn about Rupayon Jewellery, our curated edit, Bangladesh delivery, and order policies.",
);

const pillars = [
  {
    icon: "sparkles",
    title: "Curated Collection",
    description:
      "Every necklace, earring, and watch is presented with clear measurements, materials, ratings, and verified customer reviews.",
  },
  {
    icon: "truck",
    title: "Nationwide Delivery",
    description: `Inside Dhaka in 24–48 hours (${formatPrice(siteConfig.deliveryCharges.insideDhaka)}) and across Bangladesh in 2–4 business days (${formatPrice(siteConfig.deliveryCharges.outsideDhaka)}).`,
  },
  {
    icon: "gift",
    title: "Gift-Ready & Flexible",
    description:
      "Add a ribbon gift box and personal note at checkout, and pay via Cash on Delivery, bKash, or Nagad.",
  },
];

export default function AboutPage() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="site-container space-y-12">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="mb-4" variant="soft">
            <Icon className="size-3.5" name="sparkles" />
            <span>About Rupayon</span>
          </Badge>
          <h1 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
            Thoughtful discovery, with details up front.
          </h1>
          <p className="mt-5 font-sans text-body-lg leading-relaxed text-on-surface-variant">
            Rupayon Jewellery brings together everyday jewellery and timeless
            watches in a calm, transparent storefront—so you can compare
            details, save favourites, and order with confidence across
            Bangladesh.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <article
              className="rounded-3xl border border-outline-variant/75 bg-surface-container-lowest p-6 shadow-peony-sm"
              key={pillar.title}
            >
              <span
                className={`mb-4 flex size-11 items-center justify-center rounded-full ${
                  index % 2 === 0
                    ? "bg-primary-fixed text-primary"
                    : "bg-lavender-light text-lavender"
                }`}
              >
                <Icon className="size-5" name={pillar.icon} />
              </span>
              <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                {pillar.title}
              </h2>
              <p className="mt-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>

        <div className="grid gap-6 rounded-3xl border border-outline-variant/75 bg-surface-container-low/60 p-6 sm:p-10 md:grid-cols-2">
          <div>
            <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Delivery &amp; Pricing
            </p>
            <h2 className="mt-2 font-display text-headline-md font-semibold text-on-surface">
              Free delivery on {formatPrice(siteConfig.freeDeliveryThreshold)}+
            </h2>
            <p className="mt-3 font-sans text-body-sm leading-relaxed text-on-surface-variant">
              Orders of {formatPrice(siteConfig.freeDeliveryThreshold)} or more
              unlock complimentary nationwide delivery and a free ribbon gift
              box. Prices are shown in Bangladeshi taka using an approximate
              conversion from the source catalogue.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-4 border-t border-outline-variant/50 pt-5 md:border-t-0 md:border-l md:pl-8 md:pt-0">
            <div>
              <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Policies &amp; Support
              </p>
              <p className="mt-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
                Each product page lists shipping, return, and warranty terms
                directly from the source catalogue. Need help with an order?
                Reach out via WhatsApp or email anytime.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button as={Link} href="/shop">
                <span>Browse the collection</span>
                <Icon className="size-4" name="arrowRight" />
              </Button>
              <Button as={Link} href="/contact" variant="outline">
                Contact support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
