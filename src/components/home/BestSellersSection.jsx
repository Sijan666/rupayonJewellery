"use client";

import Link from "next/link";
import { BestSellersGrid } from "@/components/home/BestSellersGrid";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { useProducts } from "@/lib/useProducts";

export function BestSellersSection() {
  const { products, isLoading, error } = useProducts();
  const featuredProducts = products.slice(0, 8);
  return (
    <section
      className="bg-linear-to-b from-surface via-surface-container-low/65 to-surface py-12 sm:py-space-xl"
      id="bestsellers"
    >
      <div className="site-container">
        <div className="mb-8 flex flex-col gap-4 border-b border-outline-variant/60 pb-6 sm:mb-space-xl sm:pb-space-lg md:flex-row md:items-end md:justify-between">
          <Reveal yOffset={16}>
            <div>
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-primary">
                <Icon className="size-4" name="sparkles" />
                <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em]">
                  From the catalogue
                </span>
              </div>
              <h2 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
                Jewellery & watches
              </h2>
              <p className="mt-1 font-sans text-body-sm text-on-surface-variant sm:text-body-md">
                Browse source-listed product details, ratings, and availability.
              </p>
            </div>
          </Reveal>

          <Reveal className="self-start md:self-auto" delay={0.14} yOffset={14}>
            <Button as={Link} href="/shop" variant="outline">
              <span>View all designs</span>
              <Icon className="size-4" name="arrowRight" />
            </Button>
          </Reveal>
        </div>

        {isLoading ? (
          <p className="py-10 text-center font-sans text-body-md text-on-surface-variant">
            Loading jewellery…
          </p>
        ) : error ? (
          <p className="py-10 text-center font-sans text-body-md text-on-surface-variant">
            {error}
          </p>
        ) : (
          <Reveal delay={0.18} yOffset={20}>
            <BestSellersGrid products={featuredProducts} />
          </Reveal>
        )}
      </div>
    </section>
  );
}