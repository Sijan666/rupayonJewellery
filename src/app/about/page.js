import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "About Rupayon",
  "Learn how Rupayon presents a clear, live-sourced edit of jewellery and watches.",
);

export default function AboutPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="site-container">
        <div className="mx-auto max-w-3xl">
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            About Rupayon
          </p>
          <h1 className="mt-3 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
            Thoughtful discovery, with details up front.
          </h1>
          <p className="mt-6 font-sans text-body-lg leading-relaxed text-on-surface-variant">
            Rupayon is a simple jewellery storefront that makes it easy to browse
            products, compare details, and keep favourites close. Product
            information, availability, ratings, and reviews are loaded from the
            DummyJSON catalogue.
          </p>
          <p className="mt-4 font-sans text-body-md leading-relaxed text-on-surface-variant">
            This catalogue is provided for demonstration purposes. Prices are
            presented in Bangladeshi taka using an approximate display conversion;
            product policies and inventory may change at the source.
          </p>
          <Button as={Link} className="mt-8" href="/shop">
            Browse the collection
          </Button>
        </div>
      </div>
    </section>
  );
}
