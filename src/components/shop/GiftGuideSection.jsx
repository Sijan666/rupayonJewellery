"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { products } from "@/constants/shop";

const giftTiers = [
  {
    id: "under-1000",
    label: "Under ৳1,000",
    subtitle: "Cute, thoughtful tokens for besties & sisters",
    filter: (p) => p.price < 1000,
  },
  {
    id: "mid",
    label: "৳1,000 – ৳1,800",
    subtitle: "Everyday favourites & festive earrings",
    filter: (p) => p.price >= 1000 && p.price <= 1800,
  },
  {
    id: "luxury",
    label: "৳1,800+ Gift Sets",
    subtitle: "Showstopping chokers & ribbon gift boxes",
    filter: (p) => p.price > 1800,
  },
];

export function GiftGuideSection() {
  const [activeTier, setActiveTier] = useState("under-1000");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const currentTier =
    giftTiers.find((tier) => tier.id === activeTier) || giftTiers[0];
  const tierProducts = products.filter(currentTier.filter);

  return (
    <section className="bg-surface py-12 lg:py-16">
      <div className="site-container">
        <div className="mb-10 rounded-3xl border border-outline-variant/80 bg-gradient-to-br from-primary-fixed/60 via-surface-container-lowest to-lavender-light/70 p-6 shadow-peony-sm sm:p-10">
          <Badge className="mb-3" variant="soft">
            <Icon className="size-3.5" name="gift" />
            <span>Rupayon Gifting Edit</span>
          </Badge>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h1 className="font-display text-display-md font-semibold text-on-surface">
                Gifts made to make her smile
              </h1>
              <p className="mt-3 max-w-2xl font-sans text-body-md leading-relaxed text-on-surface-variant">
                Whether it’s a birthday, Eid salami surprise, anniversary, or
                just a little love note—pick by budget and add our ribbon gift
                box with a personalised message at checkout.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button as={Link} href="/shop?category=gifts-sets">
                  <span>Browse Gift Sets</span>
                  <Icon className="size-4" name="arrowRight" />
                </Button>
                <Button as={Link} href="/shop" variant="soft">
                  Shop Full Collection
                </Button>
              </div>
            </div>

            <div className="grid gap-3 rounded-2xl border border-outline-variant/70 bg-surface-bright/85 p-5 backdrop-blur-sm">
              {[
                {
                  icon: "gift",
                  title: "Ribbon Keepsake Box",
                  desc: "Complimentary over ৳2,000, or add for ৳80.",
                },
                {
                  icon: "sparkles",
                  title: "Handwritten Note Card",
                  desc: "Include a personal message during checkout.",
                },
                {
                  icon: "truck",
                  title: "Direct Gift Delivery",
                  desc: "Ship directly to their doorstep across Bangladesh.",
                },
              ].map((perk) => (
                <div className="flex items-start gap-3" key={perk.title}>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-primary">
                    <Icon className="size-4" name={perk.icon} />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-on-surface">
                      {perk.title}
                    </p>
                    <p className="font-sans text-body-sm text-on-surface-variant">
                      {perk.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-outline-variant/50 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Pick by Budget
            </p>
            <h2 className="mt-1 font-display text-headline-lg font-semibold text-on-surface">
              {currentTier.subtitle}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {giftTiers.map((tier) => {
              const active = tier.id === activeTier;
              return (
                <button
                  className={`rounded-full border border-primary bg-primary px-4 py-2 font-sans text-label-md font-semibold text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
                    active ? "ring-2 ring-primary/40 ring-offset-2" : "opacity-90 hover:opacity-100"
                  }`}
                  key={tier.id}
                  onClick={() => setActiveTier(tier.id)}
                  type="button"
                >
                  {tier.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-space-lg lg:grid-cols-3 xl:grid-cols-4">
          {tierProducts.map((product, index) => (
            <ProductCard
              key={product.slug}
              onQuickView={setQuickViewProduct}
              eagerImage={index < 4}
              product={product}
            />
          ))}
        </div>
      </div>

      <QuickViewModal
        key={quickViewProduct?.slug || "empty"}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </section>
  );
}
