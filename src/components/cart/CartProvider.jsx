"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { useProducts } from "@/lib/useProducts";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "rupayon-shopping-bag";
const GIFT_WRAP_STORAGE_KEY = "rupayon-gift-wrap";

function getCartItemKey(slug, finish) {
  return `${slug}::${finish || "Standard"}`;
}

export function CartProvider({ children }) {
  const {
    products,
    isLoading: productsLoading,
    error: productsError,
  } = useProducts();
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    if (productsLoading) {
      return;
    }
    const timeoutId = window.setTimeout(() => {
      try {
        const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);

        if (savedCart) {
          let parsedCart;

          try {
            parsedCart = JSON.parse(savedCart);
          } catch (error) {
            if (!(error instanceof SyntaxError)) {
              throw error;
            }

            console.error("Saved shopping bag data is invalid JSON.", error);
            window.localStorage.removeItem(CART_STORAGE_KEY);
          }

          if (Array.isArray(parsedCart)) {
            const restoredItems = parsedCart.flatMap((item) => {
              if (!item || typeof item !== "object") {
                return [];
              }

              const product = products.find(
                (candidate) => candidate.slug === item.slug,
              );

              if (!product && productsError) {
                if (
                  typeof item.slug !== "string" ||
                  !Number.isInteger(item.quantity) ||
                  item.quantity < 1 ||
                  !Number.isFinite(item.price)
                ) {
                  return [];
                }
                const finish = item.finish || "Standard";
                return [
                  {
                    ...item,
                    cartKey: getCartItemKey(item.slug, finish),
                    finish,
                  },
                ];
              }

              if (
                !product ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1
              ) {
                return [];
              }

              if (product.stock <= 0) {
                return [];
              }

              const defaultFinish = product.finishes?.[0] || "Standard";
              const finish =
                typeof item.finish === "string" &&
                (product.finishes?.includes(item.finish) || !product.finishes)
                  ? item.finish
                  : defaultFinish;

              return [
                {
                  ...product,
                  finish,
                  cartKey: getCartItemKey(product.slug, finish),
                  quantity: Math.min(item.quantity, product.stock || 10),
                },
              ];
            });
            const mergedItems = restoredItems.reduce((merged, item) => {
              const existing = merged.find(
                (candidate) => candidate.cartKey === item.cartKey,
              );
              if (existing) {
                existing.quantity = Math.min(
                  existing.quantity + item.quantity,
                  item.stock || 10,
                );
              } else {
                merged.push({ ...item });
              }
              return merged;
            }, []);

            setItems(mergedItems);
          } else if (parsedCart !== undefined) {
            console.error("Saved shopping bag data must be an array.");
            window.localStorage.removeItem(CART_STORAGE_KEY);
          }
        }

        setGiftWrap(
          window.localStorage.getItem(GIFT_WRAP_STORAGE_KEY) === "true",
        );
      } catch (error) {
        console.error(
          "Could not restore the shopping bag from storage.",
          error,
        );
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [products, productsError, productsLoading]);

  useEffect(() => {
    if (isHydrated) {
      try {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      } catch (error) {
        console.error("Could not save the shopping bag to storage.", error);
      }
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      try {
        window.localStorage.setItem(GIFT_WRAP_STORAGE_KEY, String(giftWrap));
      } catch (error) {
        console.error(
          "Could not save the gift-wrap preference to storage.",
          error,
        );
      }
    }
  }, [giftWrap, isHydrated]);

  function openDrawer() {
    setIsDrawerOpen(true);
  }

  function closeDrawer() {
    setIsDrawerOpen(false);
  }

  function addItem(product, quantity = 1, finish, options = { openCart: true }) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError("Cart quantity must be a positive whole number.");
    }

    const stockLimit = Number.isInteger(product.stock) ? product.stock : 10;
    if (stockLimit < 1) {
      showToast({
        title: "Out of stock",
        description: `${product.title} is currently unavailable.`,
        variant: "error",
      });
      return;
    }

    const safeQuantity = Math.min(quantity, stockLimit);
    const resolvedFinish = finish || product.finishes?.[0] || "Standard";
    const cartKey = getCartItemKey(product.slug, resolvedFinish);

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.cartKey === cartKey,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.cartKey === cartKey
            ? {
                ...item,
                quantity: Math.min(item.quantity + safeQuantity, stockLimit),
              }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          finish: resolvedFinish,
          cartKey,
          quantity: safeQuantity,
        },
      ];
    });

    showToast({
      title: "Added to your bag",
      description: `${product.title} (${safeQuantity})`,
      variant: "bag",
    });

    if (options?.openCart !== false) {
      setIsDrawerOpen(true);
    }
  }

  function removeItem(cartKeyOrSlug) {
    const targetItem = items.find(
      (item) => item.cartKey === cartKeyOrSlug || item.slug === cartKeyOrSlug,
    );

    setItems((currentItems) =>
      currentItems.filter(
        (item) => item.cartKey !== cartKeyOrSlug && item.slug !== cartKeyOrSlug,
      ),
    );

    if (targetItem) {
      showToast({
        title: "Removed from bag",
        description: targetItem.title,
        variant: "default",
      });
    }
  }

  function setItemQuantity(cartKeyOrSlug, quantity) {
    if (!Number.isInteger(quantity)) {
      throw new RangeError("Cart quantity must be a whole number.");
    }

    if (quantity < 1) {
      removeItem(cartKeyOrSlug);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.cartKey === cartKeyOrSlug || item.slug === cartKeyOrSlug) {
          return {
            ...item,
            quantity: Math.min(
              quantity,
              Number.isInteger(item.stock) ? item.stock : 10,
            ),
          };
        }
        return item;
      }),
    );
  }

  function clearCart() {
    setItems([]);
    setGiftWrap(false);
  }

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        addItem,
        removeItem,
        setItemQuantity,
        clearCart,
        isHydrated,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        giftWrap,
        setGiftWrap,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return cart;
}