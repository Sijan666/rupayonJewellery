"use client";

import { useCart } from "@/components/cart/CartProvider";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";

export function CartLink() {
  const { itemCount, isHydrated, openDrawer } = useCart();

  return (
    <IconButton
      aria-label={
        isHydrated
          ? `Open shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
          : "Open shopping bag"
      }
      disabled={!isHydrated}
      onClick={openDrawer}
    >
      <Icon className="size-[18px]" name="bag" />
      {isHydrated && itemCount > 0 ? (
        <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-primary to-lavender px-1 text-[10px] font-semibold leading-5 text-on-primary shadow-xs">
          {itemCount}
        </span>
      ) : null}
    </IconButton>
  );
}
