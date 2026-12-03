"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { useProducts } from "@/lib/useProducts";

const WishlistContext = createContext(null);
const WISHLIST_STORAGE_KEY = "rupayon-wishlist";

export function WishlistProvider({ children }) {
  const {
    products,
    isLoading: productsLoading,
    error: productsError,
  } = useProducts();
  const { showToast } = useToast();
  const [wishlistSlugs, setWishlistSlugs] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    if (productsLoading) {
      return;
    }
    const timeoutId = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (saved) {
          let parsed;
          try {
            parsed = JSON.parse(saved);
          } catch (error) {
            if (!(error instanceof SyntaxError)) {
              throw error;
            }
            console.error("Saved wishlist data is invalid JSON.", error);
            window.localStorage.removeItem(WISHLIST_STORAGE_KEY);
          }

          if (Array.isArray(parsed)) {
            const validSlugs = [
              ...new Set(
                parsed.filter(
                  (slug) =>
                    typeof slug === "string" &&
                    (productsError ||
                      products.some((product) => product.slug === slug)),
                ),
              ),
            ];
            setWishlistSlugs(validSlugs);
          } else if (parsed !== undefined) {
            console.error("Saved wishlist data must be an array.");
            window.localStorage.removeItem(WISHLIST_STORAGE_KEY);
          }
        }
      } catch (error) {
        console.error("Could not restore the wishlist from storage.", error);
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [products, productsError, productsLoading]);

  useEffect(() => {
    if (isHydrated) {
      try {
        window.localStorage.setItem(
          WISHLIST_STORAGE_KEY,
          JSON.stringify(wishlistSlugs),
        );
      } catch (error) {
        console.error("Could not save the wishlist to storage.", error);
      }
    }
  }, [wishlistSlugs, isHydrated]);

  function isWishlisted(slug) {
    return wishlistSlugs.includes(slug);
  }

  function toggleWishlist(slug) {
    const matchedProduct = products.find((product) => product.slug === slug);

    if (typeof slug !== "string" || (!productsError && !matchedProduct)) {
      return;
    }

    const alreadySaved = wishlistSlugs.includes(slug);

    setWishlistSlugs((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );

    showToast({
      title: alreadySaved ? "Removed from wishlist" : "Saved to wishlist",
      description: matchedProduct?.title,
      variant: alreadySaved ? "default" : "wishlist",
    });
  }

  function clearWishlist() {
    setWishlistSlugs([]);
    showToast({
      title: "Wishlist cleared",
      variant: "default",
    });
  }

  const wishlistItems = products.filter((product) =>
    wishlistSlugs.includes(product.slug),
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistSlugs,
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
        isHydrated,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider.");
  }
  return ctx;
}