"use client";

import { useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";

export function RelatedProducts({ products }) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (!products?.length) {
    return null;
  }

  return (
    <section className="mt-16 border-t border-outline-variant/40 pt-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Complete the look
          </p>
          <h2 className="mt-1 font-display text-headline-lg font-semibold text-on-surface">
            You may also love
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-space-lg lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            onQuickView={setQuickViewProduct}
            product={product}
          />
        ))}
      </div>

      <QuickViewModal
        key={quickViewProduct?.slug || "empty"}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </section>
  );
}
