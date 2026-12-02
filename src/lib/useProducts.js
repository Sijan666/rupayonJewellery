"use client";

import { useEffect, useState } from "react";

const CACHE_TTL_MS = 5 * 60 * 1000;
let productCache;
let productCacheTimestamp = 0;
let productRequest;

function hasFreshCache() {
  return Boolean(productCache) && Date.now() - productCacheTimestamp < CACHE_TTL_MS;
}

function fetchProductsFromApi() {
  if (!productRequest) {
    productRequest = fetch("/api/products", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Could not load the jewellery catalogue.");
        }
        if (!Array.isArray(data?.products)) {
          throw new Error("The jewellery catalogue returned an invalid response.");
        }
        productCache = data.products;
        productCacheTimestamp = Date.now();
        return data.products;
      })
      .finally(() => {
        productRequest = null;
      });
  }
  return productRequest;
}

export function useProducts() {
  const [products, setProducts] = useState(() => (hasFreshCache() ? productCache : []));
  const [isLoading, setIsLoading] = useState(() => !hasFreshCache());
  const [error, setError] = useState("");
  const [reloadTick, setReloadTick] = useState(0);

  function retry() {
    productCache = undefined;
    productCacheTimestamp = 0;
    setIsLoading(true);
    setError("");
    setReloadTick((tick) => tick + 1);
  }

  useEffect(() => {
    if (hasFreshCache()) {
      return;
    }

    let cancelled = false;
    fetchProductsFromApi()
      .then((items) => {
        if (!cancelled) {
          setProducts(items);
          setError("");
        }
      })
      .catch((requestError) => {
        if (!cancelled) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Could not load the jewellery catalogue.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [reloadTick]);

  return { products, isLoading, error, retry };
}
