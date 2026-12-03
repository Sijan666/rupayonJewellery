"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { siteConfig } from "@/constants/site";
import { formatPrice, getCartSubtotal } from "@/lib/utils";

export function ShoppingCartPage() {
  const {
    items,
    itemCount,
    removeItem,
    setItemQuantity,
    giftWrap,
    setGiftWrap,
    isHydrated,
  } = useCart();
  const { user, isHydrated: isAuthHydrated, requestSignInForCheckout } = useAuth();
  const subtotal = getCartSubtotal(items);
  const threshold = siteConfig.freeDeliveryThreshold;
  const remaining = Math.max(0, threshold - subtotal);
  const giftWrapCost = giftWrap && subtotal < threshold ? 80 : 0;

  if (!isHydrated) {
    return (
      <section
        aria-live="polite"
        className="site-container min-h-[55vh] py-16"
        role="status"
      >
        Loading your shopping bag…
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="site-container min-h-[55vh] py-16">
        <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Rupayon · Your bag
        </p>
        <h1 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
          Your bag is waiting
        </h1>
        <p className="mt-4 max-w-xl font-sans text-body-md leading-relaxed text-on-surface-variant">
          Explore our curated necklaces, jhumkas, bangles, and gift sets to add
          your favourites to your bag.
        </p>
        <Button as={Link} className="mt-8" href="/shop" size="lg">
          <span>Shop the collection</span>
          <Icon className="size-4" name="arrowRight" />
        </Button>
      </section>
    );
  }

  return (
    <section className="site-container min-h-[55vh] py-12 lg:py-16">
      <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Rupayon · Your bag
      </p>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
          Your shopping bag
        </h1>
        <p className="font-sans text-body-sm text-on-surface-variant">
          {itemCount} {itemCount === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <div className="mt-5 rounded-2xl border border-outline-variant/60 bg-gradient-to-r from-primary-fixed/50 to-lavender-light/60 px-4 py-3">
        <p className="flex items-center gap-2 font-sans text-body-sm font-medium text-on-surface">
          <Icon className="size-4 text-primary" name="truck" />
          {remaining === 0
            ? "You unlocked free nationwide delivery & complimentary ribbon gift packaging!"
            : `Add ${formatPrice(remaining)} more to unlock free delivery & free ribbon gift box.`}
        </p>
      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
        <div className="min-w-0 divide-y divide-outline-variant/50 border-y border-outline-variant/50">
          {items.map((item) => {
            const itemKey = item.cartKey || item.slug;
            return (
              <article
                className="grid min-w-0 grid-cols-[80px_minmax(0,1fr)] gap-x-3 gap-y-3 py-5 sm:grid-cols-[128px_minmax(0,1fr)_auto] sm:gap-4"
                key={itemKey}
              >
                <Link
                  aria-label={`View ${item.title}`}
                  className="relative block size-20 cursor-pointer overflow-hidden rounded-2xl bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-32"
                  href={`/products/${item.slug}`}
                >
                  <Image
                    alt={item.title}
                    className="object-cover"
                    fill
                    sizes="128px"
                    src={item.image}
                  />
                </Link>

                <div className="flex min-w-0 flex-col items-start">
                  <Link
                    className="cursor-pointer font-display text-body-lg font-semibold text-on-surface hover:text-primary sm:text-headline-sm"
                    href={`/products/${item.slug}`}
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 break-words font-sans text-body-sm text-on-surface-variant">
                    {item.finish ? `Finish: ${item.finish} · ` : ""}
                    {item.details}
                  </p>
                  <p className="mt-2 font-sans text-label-md font-semibold text-primary">
                    {formatPrice(item.price)} each
                  </p>

                  <div className="mt-4">
                    <QuantityStepper
                      ariaLabel={`Quantity for ${item.title}`}
                      decreaseLabel={`Remove one ${item.title}`}
                      increaseLabel={`Add one ${item.title}`}
                      max={Number.isInteger(item.stock) ? item.stock : 10}
                      min={0}
                      onChange={(qty) => setItemQuantity(itemKey, qty)}
                      size="sm"
                      value={item.quantity}
                    />
                  </div>
                </div>

                <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end sm:justify-between">
                  <p className="font-sans text-body-md font-semibold text-on-surface">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                  <button
                    aria-label={`Remove ${item.title} from bag`}
                    className="cursor-pointer font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant underline decoration-outline-variant underline-offset-4 hover:text-primary"
                    onClick={() => removeItem(itemKey)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="min-w-0 rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-peony-sm sm:p-6">
          <h2 className="font-display text-headline-sm font-semibold text-on-surface">
            Order summary
          </h2>
          <div className="mt-5 flex items-center justify-between border-b border-outline-variant/40 pb-4 font-sans text-body-sm">
            <span className="text-on-surface-variant">Items</span>
            <span className="font-medium text-on-surface">{itemCount}</span>
          </div>
          <div className="flex items-center justify-between border-b border-outline-variant/40 py-4 font-sans text-body-sm">
            <span className="text-on-surface-variant">Subtotal</span>
            <span className="font-semibold text-on-surface">
              {formatPrice(subtotal)}
            </span>
          </div>

          <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-outline-variant/60 bg-surface-container-low/60 px-3.5 py-3">
            <span className="flex items-center gap-2 font-sans text-body-sm text-on-surface">
              <input
                checked={giftWrap}
                className="size-4 accent-primary"
                onChange={(event) => setGiftWrap(event.target.checked)}
                type="checkbox"
              />
              <Icon className="size-4 text-primary" name="gift" />
              <span>Ribbon gift box &amp; card</span>
            </span>
            <span className="font-sans text-label-sm font-semibold text-primary">
              {subtotal >= threshold ? "Free" : "+৳80"}
            </span>
          </label>

          <div className="flex items-center justify-between py-4 font-sans text-body-md">
            <span className="font-semibold text-on-surface">
              Estimated Total
            </span>
            <span className="font-bold text-primary">
              {formatPrice(subtotal + giftWrapCost)}
            </span>
          </div>

          <Button
            as={Link}
            className="w-full"
            disabled={!isAuthHydrated}
            href="/checkout"
            onClick={(event) => {
              if (!user && !requestSignInForCheckout()) {
                event.preventDefault();
              }
            }}
            size="lg"
          >
            <span>Proceed to checkout</span>
            <Icon className="size-4" name="arrowRight" />
          </Button>
          <Link
            className="mt-3 block text-center font-sans text-label-sm font-semibold uppercase tracking-wider text-primary hover:underline"
            href="/shop"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
