"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice, getCartSubtotal } from "@/lib/utils";

const fieldClassName =
  "mt-2 w-full rounded-sm border border-outline-variant/70 bg-surface px-4 py-3 font-sans text-body-md text-on-surface outline-none transition-colors placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/15";

export function CheckoutPreview() {
  const { items, itemCount, isHydrated } = useCart();
  const [notice, setNotice] = useState("");
  const subtotal = getCartSubtotal(items);

  function handleSubmit(event) {
    event.preventDefault();
    setNotice(
      "Checkout preview only: your details were not sent, no order was placed, and no payment was collected.",
    );
  }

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
        <h1 className="font-display text-display-md font-semibold text-on-surface">
          Your bag is empty
        </h1>
        <p className="mt-4 font-sans text-body-md text-on-surface-variant">
          Add a piece to your bag before opening the checkout preview.
        </p>
        <Link
          className="mt-8 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-sm bg-[#0B2B26] px-6 font-sans text-label-md font-semibold uppercase tracking-wider text-primary-fixed hover:bg-primary"
          href="/#bestsellers"
        >
          Browse the collection
        </Link>
      </section>
    );
  }

  return (
    <section className="site-container min-h-[55vh] py-12 lg:py-16">
      <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Rupayon · Checkout preview
      </p>
      <h1 className="font-display text-display-md font-semibold text-on-surface">
        Delivery details
      </h1>
      <p className="mt-3 max-w-2xl font-sans text-body-md leading-relaxed text-on-surface-variant">
        Review your selected pieces and enter delivery details to preview the
        checkout. This frontend demo does not send or store your information.
      </p>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
        <form
          className="space-y-5 rounded-sm border border-outline-variant/50 bg-surface-container-lowest p-5 sm:p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
                htmlFor="checkout-name"
              >
                Full name
              </label>
              <input
                autoComplete="name"
                className={fieldClassName}
                id="checkout-name"
                name="name"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label
                className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
                htmlFor="checkout-phone"
              >
                Phone number
              </label>
              <input
                autoComplete="tel"
                className={fieldClassName}
                id="checkout-phone"
                name="phone"
                placeholder="+880"
                required
                type="tel"
              />
            </div>
          </div>

          <div>
            <label
              className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
              htmlFor="checkout-email"
            >
              Email address <span className="font-normal normal-case">(optional)</span>
            </label>
            <input
              autoComplete="email"
              className={fieldClassName}
              id="checkout-email"
              name="email"
              placeholder="you@example.com"
              type="email"
            />
          </div>

          <div>
            <label
              className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface"
              htmlFor="checkout-address"
            >
              Delivery address
            </label>
            <textarea
              autoComplete="street-address"
              className={`${fieldClassName} min-h-28 resize-y`}
              id="checkout-address"
              name="address"
              placeholder="House, road, area, city"
              required
              rows={4}
            />
          </div>

          <div className="rounded-sm border border-primary-container/35 bg-surface-container-low px-4 py-3 font-sans text-body-sm leading-relaxed text-on-surface-variant">
            This frontend preview does not submit orders or payments. Displayed
            prices and delivery details are provisional.
          </div>

          <button
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-sm bg-[#0B2B26] px-6 font-sans text-label-md font-semibold uppercase tracking-wider text-primary-fixed transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
            type="submit"
          >
            Preview checkout
          </button>
          {notice ? (
            <p
              aria-live="polite"
              className="font-sans text-body-sm leading-relaxed text-on-surface-variant"
              role="status"
            >
              {notice}
            </p>
          ) : null}
        </form>

        <aside className="rounded-sm border border-outline-variant/50 bg-surface-container-lowest p-5 sm:p-6">
          <h2 className="font-display text-headline-sm font-semibold text-on-surface">
            Your selection
          </h2>
          <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
            {itemCount} {itemCount === 1 ? "piece" : "pieces"}
          </p>
          <div className="mt-5 divide-y divide-outline-variant/40 border-y border-outline-variant/40">
            {items.map((item) => (
              <div className="flex gap-3 py-4" key={item.slug}>
                <div className="relative size-16 shrink-0 overflow-hidden rounded-sm bg-surface-container-low">
                  <Image
                    alt={item.title}
                    className="object-cover"
                    fill
                    sizes="64px"
                    src={item.image}
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-on-surface">
                    {item.title}
                  </p>
                  <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
                    {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <p className="ml-auto shrink-0 font-sans text-body-sm font-semibold text-primary">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between font-sans text-body-md font-semibold text-on-surface">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-4 font-sans text-body-sm leading-relaxed text-on-surface-variant">
            Sample prices only · Delivery is not connected
          </p>
          <Link
            className="mt-5 inline-block cursor-pointer font-sans text-label-md font-semibold uppercase tracking-wider text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            href="/cart"
          >
            Return to your bag
          </Link>
        </aside>
      </div>
    </section>
  );
}
