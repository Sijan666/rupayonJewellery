"use client";

import { useEffect, useState } from "react";

let productCache;
let productRequest;

export function useProducts() {
  const [products, setProducts] = useState(productCache || []);
  const [isLoading, setIsLoading] = useState(!productCache);
  const [error, setError] = useState("");

  useEffect(() => {
    if (productCache) {
      return;
    }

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
          return data.products;
        })
        .catch((requestError) => {
          productRequest = null;
          throw requestError;
        });
    }

    productRequest
      .then((items) => {
        productCache = items;
        setProducts(items);
        setError("");
      })
      .catch((requestError) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load the jewellery catalogue.",
        );
      })
      .finally(() => setIsLoading(false));
  }, []);

  return { products, isLoading, error };
}
