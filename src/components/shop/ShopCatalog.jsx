"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { collections, occasions, products } from "@/constants/shop";

const priceRanges = [
  { id: "all", label: "All Prices" },
  { id: "under-1000", label: "Under ৳1,000" },
  { id: "1000-1800", label: "৳1,000 – ৳1,800" },
  { id: "over-1800", label: "৳1,800+" },
];

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get("category") || "all";
  const initialCategory = collections.some(
    (collection) => collection.slug === categoryParam,
  )
    ? categoryParam
    : "all";
  const occasionParam = searchParams.get("occasion");
  const initialOccasion = occasions.includes(occasionParam)
    ? occasionParam
    : "All";
  const priceParam = searchParams.get("price");
  const initialPrice = priceRanges.some((range) => range.id === priceParam)
    ? priceParam
    : "all";
  const queryParam = searchParams.get("q") || "";

  const selectedCategory = initialCategory;
  const selectedOccasion = initialOccasion;
  const selectedPrice = initialPrice;
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [syncedQueryParam, setSyncedQueryParam] = useState(queryParam);
  if (queryParam !== syncedQueryParam) {
    setSyncedQueryParam(queryParam);
    setSearchQuery(queryParam);
  }
  const [sortBy, setSortBy] = useState("featured");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const searchParamsRef = useRef(searchParams.toString());

  useEffect(() => {
    searchParamsRef.current = searchParams.toString();
  }, [searchParams]);

  function updateUrlParam(key, value, defaultValue) {
    const params = new URLSearchParams(searchParamsRef.current);
    if (value === defaultValue || !value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const queryString = params.toString();
    searchParamsRef.current = queryString;
    router.replace(queryString ? `/shop?${queryString}` : "/shop", {
      scroll: false,
    });
  }

  function handleSearchChange(value) {
    setSearchQuery(value);
    updateUrlParam("q", value.trim() ? value : "", "");
  }

  function handleCategoryChange(slug) {
    updateUrlParam("category", slug, "all");
  }

  function handleOccasionChange(occasion) {
    updateUrlParam("occasion", occasion, "All");
  }

  function handlePriceChange(rangeId) {
    updateUrlParam("price", rangeId, "all");
  }

  function resetFilters() {
    setSortBy("featured");
    searchParamsRef.current = "";
    router.replace("/shop", { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesOccasion =
        selectedOccasion === "All" || product.occasion === selectedOccasion;
      const matchesPrice =
        selectedPrice === "all" ||
        (selectedPrice === "under-1000" && product.price < 1000) ||
        (selectedPrice === "1000-1800" &&
          product.price >= 1000 &&
          product.price <= 1800) ||
        (selectedPrice === "over-1800" && product.price > 1800);
      const matchesQuery =
        !normalizedQuery ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.details.toLowerCase().includes(normalizedQuery) ||
        product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesOccasion && matchesPrice && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [selectedCategory, selectedOccasion, selectedPrice, searchQuery, sortBy]);

  const activeCategoryLabel = collections.find(
    (c) => c.slug === selectedCategory,
  )?.title;
  const activePriceLabel = priceRanges.find(
    (r) => r.id === selectedPrice,
  )?.label;
  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedOccasion !== "All" ||
    selectedPrice !== "all" ||
    searchQuery.trim() !== "";

  return (
    <section className="bg-surface py-10 sm:py-14">
      <div className="site-container">
        <div className="mb-8 border-b border-outline-variant/50 pb-8">
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Rupayon Boutique
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-display-md font-semibold text-on-surface">
                Shop the Collection
              </h1>
              <p className="mt-2 max-w-2xl font-sans text-body-md text-on-surface-variant">
                Browse statement necklaces, lightweight jhumkas, stackable
                bangles, and keepsake gift sets curated for everyday elegance and
                celebrations.
              </p>
            </div>
            <p className="font-sans text-body-sm font-medium text-on-surface-variant">
              Showing{" "}
              <span className="font-semibold text-primary">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "piece" : "pieces"}
            </p>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Icon
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant"
              name="search"
            />
            <input
              aria-label="Search jewellery"
              className="w-full rounded-full border border-outline-variant bg-surface-container-lowest py-2.5 pl-10 pr-4 font-sans text-body-sm text-on-surface outline-none transition placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search jhumkas, choker, pearl, enamel..."
              type="search"
              value={searchQuery}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                Occasion:
              </span>
              {occasions.map((occasion) => {
                const active = selectedOccasion === occasion;
                return (
                  <button
                    className={`rounded-full border border-primary bg-primary px-3 py-1.5 font-sans text-label-sm font-medium text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
                      active ? "ring-2 ring-primary/40 ring-offset-2" : "opacity-90 hover:opacity-100"
                    }`}
                    key={occasion}
                    onClick={() => handleOccasionChange(occasion)}
                    aria-pressed={active}
                    type="button"
                  >
                    {occasion}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label
                className="font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant"
                htmlFor="catalog-sort"
              >
                Sort:
              </label>
              <select
                className="rounded-full border border-outline-variant bg-surface-container-lowest px-3.5 py-1.5 font-sans text-body-sm text-on-surface outline-none focus:border-primary"
                id="catalog-sort"
                onChange={(event) => setSortBy(event.target.value)}
                value={sortBy}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2">
          <button
            className={`rounded-full border border-primary bg-primary px-4 py-2 font-sans text-label-md font-semibold text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
              selectedCategory === "all" ? "ring-2 ring-primary/40 ring-offset-2" : "opacity-90 hover:opacity-100"
            }`}
            onClick={() => handleCategoryChange("all")}
            aria-pressed={selectedCategory === "all"}
            type="button"
          >
            All Jewellery
          </button>
          {collections.map((collection) => {
            const active = selectedCategory === collection.slug;
            return (
              <button
                className={`rounded-full border border-primary bg-primary px-4 py-2 font-sans text-label-md font-medium text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
                  active ? "ring-2 ring-primary/40 ring-offset-2" : "opacity-90 hover:opacity-100"
                }`}
                key={collection.slug}
                onClick={() => handleCategoryChange(collection.slug)}
                aria-pressed={active}
                type="button"
              >
                {collection.title}
              </button>
            );
          })}
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-outline-variant/40 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
              Budget:
            </span>
            {priceRanges.map((range) => {
              const active = selectedPrice === range.id;
              return (
                <button
                  className={`rounded-full border border-primary bg-primary px-3 py-1 font-sans text-label-sm font-medium text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
                    active ? "ring-2 ring-primary/40 ring-offset-2" : "opacity-90 hover:opacity-100"
                  }`}
                  key={range.id}
                  onClick={() => handlePriceChange(range.id)}
                  aria-pressed={active}
                  type="button"
                >
                  {range.label}
                </button>
              );
            })}
          </div>

          {hasActiveFilters ? (
            <div className="flex flex-wrap items-center gap-2">
              {activeCategoryLabel ? (
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary-fixed px-3 py-1 font-sans text-label-sm font-medium text-primary hover:bg-primary-fixed-dim hover:text-on-surface"
                  onClick={() => handleCategoryChange("all")}
                  type="button"
                >
                  <span>{activeCategoryLabel}</span>
                  <Icon className="size-3" name="close" />
                </button>
              ) : null}
              {selectedOccasion !== "All" ? (
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary-fixed px-3 py-1 font-sans text-label-sm font-medium text-primary hover:bg-primary-fixed-dim hover:text-on-surface"
                  onClick={() => handleOccasionChange("All")}
                  type="button"
                >
                  <span>{selectedOccasion}</span>
                  <Icon className="size-3" name="close" />
                </button>
              ) : null}
              {selectedPrice !== "all" && activePriceLabel ? (
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-lavender-light px-3 py-1 font-sans text-label-sm font-medium text-on-surface"
                  onClick={() => handlePriceChange("all")}
                  type="button"
                >
                  <span>{activePriceLabel}</span>
                  <Icon className="size-3" name="close" />
                </button>
              ) : null}
              {searchQuery.trim() ? (
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-lavender-light px-3 py-1 font-sans text-label-sm font-medium text-on-surface hover:bg-lavender-light/70"
                  onClick={() => handleSearchChange("")}
                  type="button"
                >
                  <span>“{searchQuery.trim()}”</span>
                  <Icon className="size-3" name="close" />
                </button>
              ) : null}
              <button
                className="font-sans text-label-sm font-semibold uppercase tracking-wider text-primary underline-offset-4 hover:underline"
                onClick={resetFilters}
                type="button"
              >
                Clear all
              </button>
            </div>
          ) : null}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-outline-variant/60 bg-surface-container-lowest px-6 py-16 text-center shadow-peony-sm">
            <p className="font-display text-headline-sm font-semibold text-on-surface">
              No matching pieces found
            </p>
            <p className="mt-2 font-sans text-body-sm text-on-surface-variant">
              Try clearing your search or choosing another category, occasion, or
              price range.
            </p>
            <Button className="mt-6" onClick={resetFilters}>
              Reset All Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-space-lg lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => (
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
