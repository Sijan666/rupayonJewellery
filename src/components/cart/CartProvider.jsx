"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { bestSellers } from "@/constants/shop";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "rupayon-shopping-bag";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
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
            const product = bestSellers.find(
              (candidate) => candidate.slug === item.slug,
            );

            if (
              !product ||
              !Number.isInteger(item.quantity) ||
              item.quantity < 1
            ) {
              return [];
            }

            return [{ ...product, quantity: item.quantity }];
          });

          if (restoredItems.length !== parsedCart.length) {
            console.error(
              "Invalid items were removed from the saved shopping bag.",
            );
          }

          setItems(restoredItems);
        } else if (parsedCart !== undefined) {
          console.error("Saved shopping bag data must be an array.");
          window.localStorage.removeItem(CART_STORAGE_KEY);
        }
      }

      setIsHydrated(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isHydrated]);

  function addItem(product, quantity = 1) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError("Cart quantity must be a positive whole number.");
    }

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.slug === product.slug,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.slug === product.slug
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...currentItems, { ...product, quantity }];
    });
  }

  function removeItem(slug) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.slug !== slug),
    );
  }

  function setItemQuantity(slug, quantity) {
    if (!Number.isInteger(quantity)) {
      throw new RangeError("Cart quantity must be a whole number.");
    }

    if (quantity < 1) {
      removeItem(slug);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.slug === slug ? { ...item, quantity } : item,
      ),
    );
  }

  return (
    <CartContext.Provider
      value={{ items, itemCount, addItem, removeItem, setItemQuantity, isHydrated }}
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
