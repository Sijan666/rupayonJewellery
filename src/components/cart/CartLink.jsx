"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { Icon } from "@/components/ui/Icon";

export function CartLink() {
  const { itemCount, isHydrated } = useCart();

  return (
    <Link
      aria-label={
        isHydrated
          ? `Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
          : "Shopping bag"
      }
      className="relative flex size-10 cursor-pointer items-center justify-center rounded-sm border border-outline-variant/70 text-primary transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      href="/cart"
    >
      <Icon className="size-[18px]" name="bag" />
      {isHydrated ? (
        <span className="absolute -right-1.5 -top-1.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-5 text-white">
          {itemCount}
        </span>
      ) : null}
    </Link>
  );
}
