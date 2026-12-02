"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { products } from "@/constants/shop";
import { formatPrice } from "@/lib/utils";
import { useModalAccessibility } from "@/lib/useModalAccessibility";

const trendingTerms = ["Kundan Jhumka", "Bridal Choker", "Nakphul", "Under ৳1,500"];

export function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const modalRef = useModalAccessibility({ enabled: isOpen, onClose });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return products.slice(0, 4);
    }
    if (q === "under ৳1,500" || q === "under 1500") {
      return products.filter((product) => product.price <= 1500).slice(0, 6);
    }
    return products
      .filter(
        (product) =>
          product.title.toLowerCase().includes(q) ||
          product.categoryLabel.toLowerCase().includes(q) ||
          product.details.toLowerCase().includes(q) ||
          product.occasion.toLowerCase().includes(q) ||
          product.specs?.embellishments?.toLowerCase().includes(q) ||
          product.specs?.plating?.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      aria-labelledby="search-modal-title"
      aria-modal="true"
      className="fixed inset-0 z-[75] flex items-start justify-center p-4 pt-20 sm:pt-24"
      role="dialog"
      ref={modalRef}
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-on-surface/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-outline-variant bg-surface shadow-drawer">
        <div className="flex items-center gap-3 border-b border-outline-variant/60 bg-surface-container-lowest px-5 py-4">
          <Icon className="size-5 shrink-0 text-primary" name="search" />
          <h2 className="sr-only" id="search-modal-title">
            Search Rupayon Jewellery
          </h2>
          <input
            aria-label="Search Rupayon Jewellery"
            className="w-full bg-transparent font-sans text-body-md text-on-surface outline-none placeholder:text-on-surface-variant/70"
            data-modal-initial-focus
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search jhumkas, chokers, bracelets, gift boxes..."
            type="search"
            value={query}
          />
          <IconButton
            aria-label="Close search"
            onClick={onClose}
            size="sm"
            variant="surface"
          >
            <Icon className="size-4" name="close" />
          </IconButton>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
              Trending:
            </span>
            {trendingTerms.map((term) => (
              <button
                className="rounded-full border border-primary bg-primary px-3 py-1 font-sans text-label-sm font-medium text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98]"
                key={term}
                onClick={() => setQuery(term)}
                type="button"
              >
                {term}
              </button>
            ))}
          </div>

          <p className="mb-3 font-sans text-label-sm font-semibold uppercase tracking-wider text-primary">
            {query.trim() ? `Matches (${results.length})` : "Popular Picks"}
          </p>

          {results.length === 0 ? (
            <div className="rounded-2xl border border-outline-variant/50 bg-surface-container-low/50 p-6 text-center">
              <p className="font-display text-base font-semibold text-on-surface">
                No pieces found for “{query}”
              </p>
              <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
                Try another keyword or browse our full collection.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {results.map((product) => (
                <Link
                  className="group flex items-center gap-3 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-2.5 transition hover:border-primary/50 hover:shadow-peony-sm"
                  href={`/products/${product.slug}`}
                  key={product.slug}
                  onClick={onClose}
                >
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-surface-container-low">
                    <Image
                      alt={product.title}
                      className="object-cover"
                      fill
                      sizes="64px"
                      src={product.image}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-sm font-semibold text-on-surface group-hover:text-primary">
                      {product.title}
                    </span>
                    <span className="block truncate font-sans text-[11px] text-on-surface-variant">
                      {product.categoryLabel}
                    </span>
                    <span className="mt-0.5 block font-sans text-label-md font-bold text-primary">
                      {formatPrice(product.price)}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-5 border-t border-outline-variant/40 pt-4 text-center">
            <Link
              className="inline-flex items-center gap-1.5 font-sans text-label-md font-semibold uppercase tracking-wider text-primary hover:underline"
              href={
                query.trim()
                  ? `/shop?q=${encodeURIComponent(query.trim())}`
                  : "/shop"
              }
              onClick={onClose}
            >
              <span>View all results in Shop</span>
              <Icon className="size-4" name="arrowRight" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
