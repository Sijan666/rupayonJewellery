"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { Icon } from "@/components/ui/Icon";
import { formatPrice, getCartSubtotal } from "@/lib/utils";

export function ShoppingCartPage() {
  const { items, itemCount, removeItem, setItemQuantity, isHydrated } = useCart();
  const subtotal = getCartSubtotal(items);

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
        <h1 className="font-display text-display-md font-semibold text-on-surface">
          Your bag is waiting
        </h1>
        <p className="mt-4 max-w-xl font-sans text-body-md leading-relaxed text-on-surface-variant">
          Explore the sample collection and add a piece to your bag. Displayed
          prices are provisional and for preview only.
        </p>
        <Link
          className="mt-8 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#0B2B26] px-6 font-sans text-label-md font-semibold uppercase tracking-wider text-primary-fixed transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          href="/#bestsellers"
        >
          Browse the collection
          <Icon className="size-4" name="arrowRight" />
        </Link>
      </section>
    );
  }

  return (
    <section className="site-container min-h-[55vh] py-12 lg:py-16">
      <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Rupayon · Your bag
      </p>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-display-md font-semibold text-on-surface">
          Your shopping bag
        </h1>
        <p className="font-sans text-body-sm text-on-surface-variant">
          {itemCount} {itemCount === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
        <div className="divide-y divide-outline-variant/50 border-y border-outline-variant/50">
          {items.map((item) => (
            <article
              className="grid gap-4 py-5 sm:grid-cols-[128px_1fr_auto]"
              key={item.slug}
            >
              <Link
                aria-label={`View ${item.title}`}
                className="relative block aspect-square cursor-pointer overflow-hidden rounded-sm bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-32"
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

              <div className="flex flex-col items-start">
                <Link
                  className="cursor-pointer font-display text-headline-sm font-semibold text-on-surface hover:text-primary"
                  href={`/products/${item.slug}`}
                >
                  {item.title}
                </Link>
                <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
                  {item.details}
                </p>
                <p className="mt-2 font-sans text-label-md font-semibold text-primary">
                  {formatPrice(item.price)} each
                </p>

                <div className="mt-4 inline-flex h-9 items-center rounded-sm border border-outline-variant bg-white">
                  <button
                    aria-label={`Remove one ${item.title}`}
                    className="flex h-full w-9 cursor-pointer items-center justify-center text-primary hover:bg-primary/5"
                    onClick={() =>
                      setItemQuantity(item.slug, item.quantity - 1)
                    }
                    type="button"
                  >
                    <Icon className="size-4" name="minus" />
                  </button>
                  <span
                    aria-label={`Quantity ${item.quantity}`}
                    className="min-w-8 text-center font-sans text-body-sm"
                  >
                    {item.quantity}
                  </span>
                  <button
                    aria-label={`Add one ${item.title}`}
                    className="flex h-full w-9 cursor-pointer items-center justify-center text-primary hover:bg-primary/5"
                    onClick={() =>
                      setItemQuantity(item.slug, item.quantity + 1)
                    }
                    type="button"
                  >
                    <Icon className="size-4" name="plus" />
                  </button>
                </div>
              </div>

              <button
                aria-label={`Remove ${item.title} from bag`}
                className="cursor-pointer self-start font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant underline decoration-outline-variant underline-offset-4 hover:text-primary"
                onClick={() => removeItem(item.slug)}
                type="button"
              >
                Remove
              </button>
            </article>
          ))}
        </div>

        <aside className="rounded-sm border border-outline-variant/50 bg-surface-container-lowest p-5 sm:p-6">
          <h2 className="font-display text-headline-sm font-semibold text-on-surface">
            Order summary
          </h2>
          <div className="mt-5 flex items-center justify-between border-b border-outline-variant/40 pb-4 font-sans text-body-sm">
            <span className="text-on-surface-variant">Items</span>
            <span className="font-medium text-on-surface">{itemCount}</span>
          </div>
          <div className="flex items-start justify-between gap-4 py-4 font-sans text-body-sm">
            <span className="text-on-surface-variant">Subtotal</span>
            <span className="text-right font-semibold text-primary">
              {formatPrice(subtotal)}
            </span>
          </div>
          <p className="mb-5 font-sans text-body-sm leading-relaxed text-on-surface-variant">
            Sample prices only · No order or payment is submitted
          </p>
          <Link
            className="flex min-h-12 cursor-pointer items-center justify-center rounded-sm bg-[#0B2B26] px-5 font-sans text-label-md font-semibold uppercase tracking-wider text-primary-fixed transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            href="/checkout"
          >
            Continue to checkout
          </Link>
          <p className="mt-3 text-center font-sans text-label-sm text-on-surface-variant">
            Preview only · No order or payment is submitted
          </p>
        </aside>
      </div>
    </section>
  );
}
