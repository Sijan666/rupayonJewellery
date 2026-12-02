"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useProducts } from "@/lib/useProducts";

const categories = [
  { value: "all", label: "All" },
  { value: "womens-jewellery", label: "Jewellery" },
  { value: "womens-watches", label: "Watches" },
];

const priceRanges = [
  { value: "all", label: "Any price" },
  { value: "under-2500", label: "Under ৳2,500" },
  { value: "2500-7000", label: "৳2,500–৳7,000" },
  { value: "over-7000", label: "Over ৳7,000" },
];

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { products, isLoading, error, retry } = useProducts();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const category = categories.some(
    (item) => item.value === searchParams.get("category"),
  )
    ? searchParams.get("category")
    : "all";
  const priceRange = priceRanges.some(
    (item) => item.value === searchParams.get("price"),
  )
    ? searchParams.get("price")
    : "all";
  const sortBy = ["featured", "price-asc", "price-desc", "rating"].includes(
    searchParams.get("sort"),
  )
    ? searchParams.get("sort")
    : "featured";
  const queryParam = searchParams.get("q") || "";

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setSearchQuery(queryParam),
      0,
    );
    return () => window.clearTimeout(timeoutId);
  }, [queryParam]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed === queryParam) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (!trimmed) {
        params.delete("q");
      } else {
        params.set("q", trimmed);
      }
      const queryString = params.toString();
      router.replace(queryString ? `/shop?${queryString}` : "/shop", {
        scroll: false,
      });
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchQuery, queryParam, searchParams, router]);

  function updateParam(key, value, defaultValue) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === defaultValue) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const queryString = params.toString();
    router.replace(queryString ? `/shop?${queryString}` : "/shop", {
      scroll: false,
    });
  }

  function resetFilters() {
    setSearchQuery("");
    router.replace("/shop", { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under-2500" && product.price < 2500) ||
        (priceRange === "2500-7000" &&
          product.price >= 2500 &&
          product.price <= 7000) ||
        (priceRange === "over-7000" && product.price > 7000);
      const matchesQuery =
        !query ||
        `${product.title} ${product.description} ${product.brand} ${product.categoryLabel}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesPrice && matchesQuery;
    });

    return filtered.sort((first, second) => {
      if (sortBy === "price-asc") return first.price - second.price;
      if (sortBy === "price-desc") return second.price - first.price;
      if (sortBy === "rating") return second.rating - first.rating;
      return Number(second.featured) - Number(first.featured);
    });
  }, [products, category, priceRange, searchQuery, sortBy]);

  return (
    <section className="bg-surface py-10 sm:py-14">
      <div className="site-container">
        <div className="mb-8 border-b border-outline-variant/50 pb-7">
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            The collection
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h1 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
              Shop jewellery
            </h1>
            {!isLoading && !error ? (
              <p className="font-sans text-body-sm text-on-surface-variant">
                {filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mb-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
          <label className="relative">
            <span className="sr-only">Search jewellery and watches</span>
            <Icon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" name="search" />
            <input
              className="w-full rounded-full border border-outline-variant bg-surface-container-lowest py-3 pl-10 pr-4 font-sans text-body-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products"
              type="search"
              value={searchQuery}
            />
          </label>
          <label>
            <span className="sr-only">Filter by price range</span>
            <select
              className="w-full rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-3 font-sans text-body-sm text-on-surface outline-none focus:border-primary"
              onChange={(event) => updateParam("price", event.target.value, "all")}
              value={priceRange}
            >
              {priceRanges.map((range) => (
                <option key={range.value} value={range.value}>{range.label}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort products</span>
            <select
              className="w-full rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-3 font-sans text-body-sm text-on-surface outline-none focus:border-primary"
              onChange={(event) => updateParam("sort", event.target.value, "featured")}
              value={sortBy}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </label>
        </div>

        <div aria-label="Filter by product category" className="mb-8 flex flex-wrap gap-2">
          {categories.map((item) => {
            const active = category === item.value;
            return (
              <button
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 font-sans text-label-md font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-on-primary"
                    : "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary"
                }`}
                key={item.value}
                onClick={() => updateParam("category", item.value, "all")}
                type="button"
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {isLoading ? (
          <p className="py-16 text-center font-sans text-body-md text-on-surface-variant" role="status">
            Loading products…
          </p>
        ) : error ? (
          <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest px-6 py-12 text-center">
            <p className="font-sans text-body-md text-on-surface-variant">{error}</p>
            <Button className="mt-5" onClick={retry} variant="secondary">
              Try again
            </Button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest px-6 py-14 text-center">
            <p className="font-display text-headline-sm font-semibold text-on-surface">No matching products</p>
            <Button className="mt-5" onClick={resetFilters} variant="secondary">Clear filters</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard
                eagerImage={index < 4}
                key={product.id}
                onQuickView={setQuickViewProduct}
                product={product}
              />
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        key={quickViewProduct?.id || "empty"}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
    </section>
  );
}
