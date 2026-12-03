"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { siteConfig } from "@/constants/site";
import { formatPrice, getCartSubtotal } from "@/lib/utils";
import { useModalAccessibility } from "@/lib/useModalAccessibility";

const luxuryEase = [0.16, 1, 0.3, 1];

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
  const { user, isHydrated: isAuthHydrated, requestSignInForCheckout } = useAuth();

  const drawerRef = useModalAccessibility({
    enabled: isDrawerOpen,
    onClose: closeDrawer,
  });

  const subtotal = getCartSubtotal(items);
  const threshold = siteConfig.freeDeliveryThreshold;
  const remainingForFreeDelivery = Math.max(0, threshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));

  return (
    <AnimatePresence>
      {isDrawerOpen ? (
        <div
          aria-labelledby="cart-drawer-title"
          aria-modal="true"
          className="fixed inset-0 z-70 flex justify-end"
          role="dialog"
          ref={drawerRef}
          tabIndex={-1}
        >
          <motion.div
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="fixed inset-0 bg-on-surface/45 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={closeDrawer}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />

          <motion.aside
            animate={{ x: 0 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-outline-variant bg-surface shadow-drawer"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            transition={{ duration: 0.45, ease: luxuryEase }}
          >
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

            <div className="border-b border-outline-variant/40 bg-linear-to-r from-primary-fixed/60 to-lavender-light/70 px-5 py-3">
              <div className="mb-1.5 flex items-center justify-between font-sans text-body-sm text-on-surface">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Icon className="size-4 text-primary" name="truck" />
                  {remainingForFreeDelivery === 0
                    ? "Unlocked: Free delivery across Bangladesh!"
                    : `Add ${formatPrice(remainingForFreeDelivery)} more for free delivery`}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-outline-variant/60">
                <motion.div
                  animate={{ width: `${progressPercent}%` }}
                  className="h-full rounded-full bg-linear-to-r from-primary to-lavender"
                  initial={false}
                  transition={{ duration: 0.45, ease: luxuryEase }}
                />
              </div>
            </div>

            {items.length === 0 ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-1 flex-col items-center justify-center px-6 text-center"
                initial={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4, ease: luxuryEase }}
              >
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
              </motion.div>
            ) : (
              <>
                <div className="flex-1 divide-y divide-outline-variant/40 overflow-x-hidden overflow-y-auto px-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const itemKey = item.cartKey || item.slug;
                      return (
                        <motion.div
                          animate={{ opacity: 1, x: 0, height: "auto" }}
                          className="flex gap-3.5 py-4"
                          exit={{
                            opacity: 0,
                            x: 36,
                            height: 0,
                            paddingTop: 0,
                            paddingBottom: 0,
                            overflow: "hidden",
                          }}
                          initial={{ opacity: 0, x: 20 }}
                          key={itemKey}
                          layout
                          transition={{ duration: 0.35, ease: luxuryEase }}
                        >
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
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <div className="border-t border-outline-variant/60 bg-surface-container-lowest px-5 py-4">
                  <label className="mb-3 flex cursor-pointer items-center justify-between rounded-xl border border-outline-variant/60 bg-surface-container-low/60 px-3 py-2.5 transition hover:border-primary/40">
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
                    <Button
                      as={Link}
                      disabled={!isAuthHydrated}
                      href="/checkout"
                      onClick={(event) => {
                        if (!user) {
                          event.preventDefault();
                          closeDrawer();
                          window.setTimeout(
                            () => requestSignInForCheckout(),
                            500,
                          );
                          return;
                        }
                        closeDrawer();
                      }}
                    >
                      <span>Checkout</span>
                      <Icon className="size-4" name="arrowRight" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}