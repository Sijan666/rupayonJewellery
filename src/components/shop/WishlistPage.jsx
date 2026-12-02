"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { useWishlist } from "@/components/shop/WishlistProvider";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function WishlistPage() {
  const { wishlistItems, clearWishlist, isHydrated } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (!isHydrated) {
    return (
      <section className="site-container min-h-[55vh] py-16" role="status">
        Loading your saved favourites…
      </section>
    );
  }

  return (
    <section className="bg-surface py-12 lg:py-16">
      <div className="site-container min-h-[55vh]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant/50 pb-6">
          <div>
            <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Rupayon · Saved Pieces
            </p>
            <h1 className="mt-1 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
              Your Wishlist
            </h1>
            <p className="mt-2 font-sans text-body-md text-on-surface-variant">
              Keep your favourite necklaces, earrings, and gift ideas in one
              place.
            </p>
          </div>
          {wishlistItems.length > 0 ? (
            <Button onClick={clearWishlist} size="sm" variant="soft">
              Clear Wishlist
            </Button>
          ) : null}
        </div>

        {wishlistItems.length === 0 ? (
          <div className="rounded-3xl border border-outline-variant/60 bg-surface-container-lowest px-6 py-16 text-center shadow-peony-sm">
            <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary-fixed text-primary">
              <Icon className="size-6" name="heart" />
            </span>
            <h2 className="font-display text-headline-sm font-semibold text-on-surface">
              No saved favourites yet
            </h2>
            <p className="mx-auto mt-2 max-w-md font-sans text-body-sm text-on-surface-variant">
              Tap the heart icon on any piece while browsing to save it here for
              later.
            </p>
            <Button as={Link} className="mt-6" href="/shop">
              <span>Explore the Shop</span>
              <Icon className="size-4" name="arrowRight" />
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 sm:gap-space-lg lg:grid-cols-3 xl:grid-cols-4">
            {wishlistItems.map((product, index) => (
              <ProductCard
                key={product.slug}
                onQuickView={setQuickViewProduct}
                eagerImage={index < 4}
                product={product}
              />
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        key={quickViewProduct?.slug || "empty"}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </section>
  );
}
