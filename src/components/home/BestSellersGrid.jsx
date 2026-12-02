"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";

const categoryTabs = [
  { slug: "all", label: "All" },
  { slug: "earrings-jhumkas", label: "Jhumka & Earrings" },
  { slug: "statement-necklaces", label: "Chokers & Necklaces" },
  { slug: "bangles-bracelets", label: "Bala & Bangles" },
  { slug: "gifts-sets", label: "Bridal & Festive Sets" },
];

export function BestSellersGrid({ products }) {
  const [activeTab, setActiveTab] = useState("all");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const visibleProducts = useMemo(() => {
    const productList = Array.isArray(products) ? products : [];
    if (activeTab === "all") {
      return productList;
    }
    return productList.filter((product) => product.category === activeTab);
  }, [activeTab, products]);

  return (
    <>
      <div
        aria-label="Filter best sellers by category"
        className="mb-6 flex flex-wrap items-center justify-center gap-2"
        role="tablist"
      >
        {categoryTabs.map((tab) => {
          const active = activeTab === tab.slug;
          return (
            <button
              aria-selected={active}
              className={`rounded-full border border-primary bg-primary px-3.5 py-1.5 font-sans text-label-sm font-semibold text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
                active ? "ring-2 ring-primary/40 ring-offset-2" : "opacity-90 hover:opacity-100"
              }`}
              key={tab.slug}
              onClick={() => setActiveTab(tab.slug)}
              role="tab"
              type="button"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-space-lg lg:grid-cols-4">
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.slug}
            onQuickView={setQuickViewProduct}
            eagerImage={index < 4}
            product={product}
          />
        ))}
      </div>

      <QuickViewModal
        key={quickViewProduct?.slug || "empty"}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </>
  );
}
