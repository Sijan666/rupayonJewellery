"use client";

import Image from "next/image";
import Link from "next/link";
import { useProducts } from "@/lib/useProducts";

const categories = [
  { id: "womens-jewellery", name: "Jewellery", note: "Everyday details" },
  { id: "womens-watches", name: "Watches", note: "Timeless accents" },
];

export function CategorySection() {
  const { products, isLoading, error } = useProducts();

  return (
    <section aria-labelledby="category-title" className="py-12 sm:py-16">
      <div className="site-container">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Explore
            </p>
            <h2 className="mt-1 font-display text-headline-lg font-semibold text-on-surface" id="category-title">
              Shop by category
            </h2>
          </div>
          <Link className="font-sans text-label-md font-semibold text-primary hover:underline" href="/shop">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((category) => {
            const product = products.find((item) => item.category === category.id);
            return (
              <Link
                className="group relative flex min-h-56 items-end overflow-hidden rounded-3xl border border-outline-variant bg-surface-container shadow-peony-sm"
                href={`/shop?category=${category.id}`}
                key={category.id}
              >
                {product?.image ? (
                  <Image
                    alt={product.title}
                    className="object-cover"
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    src={product.image}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed to-lavender-light" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/75 to-transparent" />
                <span className="relative z-10 p-6 text-on-primary">
                  <span className="block font-sans text-label-sm uppercase tracking-[0.16em]">
                    {category.note}
                  </span>
                  <span className="mt-1 block font-display text-headline-lg font-semibold">
                    {category.name}
                  </span>
                  {isLoading ? (
                    <span className="text-body-sm">Loading collection…</span>
                  ) : error && !product ? (
                    <span className="text-body-sm">Browse category</span>
                  ) : null}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
