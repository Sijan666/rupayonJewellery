import Link from "next/link";
import { BestSellersGrid } from "@/components/home/BestSellersGrid";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { bestSellers } from "@/constants/shop";

export function BestSellersSection() {
  return (
    <section
      className="bg-gradient-to-b from-surface via-surface-container-low/65 to-surface py-12 sm:py-space-xl"
      id="bestsellers"
    >
      <div className="site-container">
        <div className="mb-8 flex flex-col gap-4 border-b border-outline-variant/60 pb-6 sm:mb-space-xl sm:pb-space-lg md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 text-primary">
              <Icon className="size-4" name="sparkles" />
              <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em]">
                Handpicked favourites
              </span>
            </div>
            <h2 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
              Jewellery with personality
            </h2>
            <p className="mt-1 font-sans text-body-sm text-on-surface-variant sm:text-body-md">
              Save to your wishlist, explore finishes, or add straight to your
              bag.
            </p>
          </div>
          <Button
            as={Link}
            className="self-start md:self-auto"
            href="/shop"
            variant="outline"
          >
            <span>View all designs</span>
            <Icon className="size-4" name="arrowRight" />
          </Button>
        </div>

        <BestSellersGrid products={bestSellers} />
      </div>
    </section>
  );
}
