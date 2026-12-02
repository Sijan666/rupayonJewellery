"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { siteConfig } from "@/constants/site";
import { formatPrice, getCartSubtotal } from "@/lib/utils";
import { useModalAccessibility } from "@/lib/useModalAccessibility";

export function CartDrawer() {
  const {
    items,
    itemCount,
    isDrawerOpen,
    closeDrawer,
    setItemQuantity,
    removeItem,
    giftWrap,
    setGiftWrap,
  } = useCart();

  const drawerRef = useModalAccessibility({
    enabled: isDrawerOpen,
    onClose: closeDrawer,
  });

  if (!isDrawerOpen) {
    return null;
  }

  const subtotal = getCartSubtotal(items);
  const threshold = siteConfig.freeDeliveryThreshold;
  const remainingForFreeDelivery = Math.max(0, threshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));

  return (
    <div
      aria-labelledby="cart-drawer-title"
      aria-modal="true"
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      ref={drawerRef}
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-on-surface/45 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-outline-variant bg-surface shadow-drawer">
        <div className="flex items-center justify-between border-b border-outline-variant/60 bg-surface-container-lowest px-5 py-4">
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              Rupayon Bag
            </p>
            <h2
              className="font-display text-headline-sm font-semibold text-on-surface"
              id="cart-drawer-title"
            >
              Your Shopping Bag ({itemCount})
            </h2>
          </div>
          <IconButton
            aria-label="Close shopping bag"
            onClick={closeDrawer}
            size="sm"
            variant="surface"
          >
            <Icon className="size-4" name="close" />
          </IconButton>
        </div>

        <div className="border-b border-outline-variant/40 bg-gradient-to-r from-primary-fixed/60 to-lavender-light/70 px-5 py-3">
          <div className="mb-1.5 flex items-center justify-between font-sans text-body-sm text-on-surface">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Icon className="size-4 text-primary" name="truck" />
              {remainingForFreeDelivery === 0
                ? "Unlocked: Free delivery across Bangladesh!"
                : `Add ${formatPrice(remainingForFreeDelivery)} more for free delivery`}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-outline-variant/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-lavender transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary-fixed text-primary">
              <Icon className="size-6" name="bag" />
            </span>
            <h3 className="font-display text-headline-sm font-semibold text-on-surface">
              Your bag is empty
            </h3>
            <p className="mt-2 max-w-xs font-sans text-body-sm text-on-surface-variant">
              Explore our curated jhumkas, necklaces, and gift sets to find
              something special.
            </p>
            <Button
              as={Link}
              className="mt-6"
              href="/shop"
              onClick={closeDrawer}
            >
              <span>Browse Jewellery</span>
              <Icon className="size-4" name="arrowRight" />
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-outline-variant/40 overflow-y-auto px-5">
              {items.map((item) => {
                const itemKey = item.cartKey || item.slug;
                return (
                  <div className="flex gap-3.5 py-4" key={itemKey}>
                    <Link
                      className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-outline-variant/40 bg-surface-container-low"
                      href={`/products/${item.slug}`}
                      onClick={closeDrawer}
                    >
                      <Image
                        alt={item.title}
                        className="object-cover"
                        fill
                        sizes="80px"
                        src={item.image}
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          className="truncate font-display text-base font-semibold text-on-surface hover:text-primary"
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                        >
                          {item.title}
                        </Link>
                        <button
                          aria-label={`Remove ${item.title}`}
                          className="shrink-0 font-sans text-label-sm text-on-surface-variant underline-offset-4 hover:text-primary hover:underline"
                          onClick={() => removeItem(itemKey)}
                          type="button"
                        >
                          Remove
                        </button>
                      </div>
                      {item.finish ? (
                        <p className="mt-0.5 font-sans text-label-sm text-on-surface-variant">
                          Finish: {item.finish}
                        </p>
                      ) : null}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <QuantityStepper
                          decreaseLabel={`Decrease quantity of ${item.title}`}
                          increaseLabel={`Increase quantity of ${item.title}`}
                          max={Number.isInteger(item.stock) ? item.stock : 10}
                          min={0}
                          onChange={(qty) => setItemQuantity(itemKey, qty)}
                          size="sm"
                          value={item.quantity}
                        />
                        <p className="font-sans text-body-md font-semibold text-primary">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-outline-variant/60 bg-surface-container-lowest px-5 py-4">
              <label className="mb-3 flex cursor-pointer items-center justify-between rounded-xl border border-outline-variant/60 bg-surface-container-low/60 px-3 py-2.5">
                <span className="flex items-center gap-2 font-sans text-body-sm text-on-surface">
                  <input
                    checked={giftWrap}
                    className="size-4 accent-primary"
                    onChange={(event) => setGiftWrap(event.target.checked)}
                    type="checkbox"
                  />
                  <Icon className="size-4 text-primary" name="gift" />
                  <span>Add ribbon gift box &amp; note</span>
                </span>
                <span className="font-sans text-label-sm font-semibold text-primary">
                  {subtotal >= threshold ? "Free" : "+৳80"}
                </span>
              </label>

              <div className="mb-3 flex items-center justify-between font-sans text-body-md">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="font-semibold text-on-surface">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <Button
                  as={Link}
                  href="/cart"
                  onClick={closeDrawer}
                  variant="outline"
                >
                  View Bag
                </Button>
                <Button as={Link} href="/checkout" onClick={closeDrawer}>
                  <span>Checkout</span>
                  <Icon className="size-4" name="arrowRight" />
                </Button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
