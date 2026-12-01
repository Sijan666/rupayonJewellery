"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Icon } from "@/components/ui/Icon";

export function ProductPurchaseActions({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, isHydrated } = useCart();

  function handleAddToBag() {
    addItem(product, quantity);
    setAdded(true);
  }

  return (
    <div className="mt-8">
      <div className="mb-5 flex items-center gap-4">
        <span className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface">
          Quantity
        </span>
        <div
          aria-label="Product quantity"
          className="inline-flex h-11 items-center rounded-sm border border-outline-variant bg-white"
          role="group"
        >
          <button
            aria-label="Decrease quantity"
            className="flex h-full w-10 cursor-pointer items-center justify-center text-primary hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={quantity === 1}
            onClick={() => {
              setQuantity((currentQuantity) => currentQuantity - 1);
              setAdded(false);
            }}
            type="button"
          >
            <Icon className="size-4" name="minus" />
          </button>
          <span
            aria-live="polite"
            className="min-w-9 text-center font-sans text-body-md text-on-surface"
          >
            {quantity}
          </span>
          <button
            aria-label="Increase quantity"
            className="flex h-full w-10 cursor-pointer items-center justify-center text-primary hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={quantity === 10}
            onClick={() => {
              setQuantity((currentQuantity) => currentQuantity + 1);
              setAdded(false);
            }}
            type="button"
          >
            <Icon className="size-4" name="plus" />
          </button>
        </div>
      </div>

      <button
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#0B2B26] px-6 font-sans text-label-md font-semibold uppercase tracking-[0.12em] text-primary-fixed transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto sm:min-w-64"
        onClick={handleAddToBag}
        disabled={!isHydrated}
        type="button"
      >
        <Icon className="size-5" name="bag" />
        Add to bag
      </button>

      {added ? (
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-body-sm text-on-surface-variant" role="status">
          Added to your bag.
          <Link
            className="cursor-pointer font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            href="/cart"
          >
            View bag
          </Link>
        </p>
      ) : null}
    </div>
  );
}
