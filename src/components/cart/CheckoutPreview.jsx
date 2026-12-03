"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/constants/site";
import { formatPrice, getCartSubtotal } from "@/lib/utils";

const paymentMethods = [
  {
    id: "cod",
    label: "Cash on Delivery",
    note: "Pay in cash when your parcel arrives",
  },
  {
    id: "bkash",
    label: "bKash",
    note: "Send payment & share TrxID on confirmation",
  },
  {
    id: "nagad",
    label: "Nagad",
    note: "Quick mobile wallet transfer",
  },
];

export function CheckoutPreview() {
  const { items, itemCount, giftWrap, clearCart, isHydrated } = useCart();
  const {
    user,
    isHydrated: isAuthHydrated,
    requestSignInForCheckout,
  } = useAuth();
  const [deliveryZone, setDeliveryZone] = useState("insideDhaka");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [giftNote, setGiftNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [storageWarning, setStorageWarning] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const prefilledUserId = useRef("");

  useEffect(() => {
    if (!isAuthHydrated || !user || prefilledUserId.current === user.id) {
      return;
    }
    const timeoutId = window.setTimeout(() => {
      const defaultAddress = user.addresses?.find((address) => address.isDefault);
      setCustomer({
        name: defaultAddress?.name || user.name,
        phone: defaultAddress?.phone || user.phone,
        email: user.email,
        address: defaultAddress?.address || "",
      });
      if (defaultAddress?.deliveryZone) {
        setDeliveryZone(defaultAddress.deliveryZone);
      }
      prefilledUserId.current = user.id;
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [isAuthHydrated, user]);

  const subtotal = getCartSubtotal(items);
  const freeDelivery = subtotal >= siteConfig.freeDeliveryThreshold;
  const deliveryFee = freeDelivery
    ? 0
    : siteConfig.deliveryCharges[deliveryZone];
  const giftWrapFee = giftWrap && !freeDelivery ? 80 : 0;
  const grandTotal = subtotal + deliveryFee + giftWrapFee;

  function buildWhatsappOrderUrl() {
    const lines = [
      "Hello Rupayon Jewellery! I would like to place an order:",
      "",
      ...items.map(
        (item) =>
          `• ${item.title} (${item.finish || "Standard"}) × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`,
      ),
      "",
      `Delivery: ${deliveryZone === "insideDhaka" ? "Inside Dhaka" : "Outside Dhaka"} (${deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)})`,
      `Payment: ${paymentMethods.find((m) => m.id === paymentMethod)?.label}`,
      giftWrap ? `Gift Box: Yes${giftNote ? ` — Note: "${giftNote}"` : ""}` : "",
      `Total: ${formatPrice(grandTotal)}`,
      "",
      customer.name ? `Name: ${customer.name}` : "",
      customer.phone ? `Phone: ${customer.phone}` : "",
      customer.address ? `Address: ${customer.address}` : "",
    ].filter(Boolean);

    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function handleWhatsappOrderClick(event) {
    if (!requestSignInForCheckout({ redirectTo: "/checkout" })) {
      event.preventDefault();
      return;
    }
    const form = event.currentTarget.closest("form");
    if (!form?.reportValidity()) {
      event.preventDefault();
    }
  }

  function clearFieldError(fieldName) {
    setFieldErrors((prev) => {
      if (!prev[fieldName]) {
        return prev;
      }
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!requestSignInForCheckout({ redirectTo: "/checkout" })) {
      return;
    }
    setSubmitError("");
    setFieldErrors({});
    setStorageWarning("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          items: items.map(({ slug, finish, quantity }) => ({
            slug,
            finish,
            quantity,
          })),
          deliveryZone,
          paymentMethod,
          giftWrap,
          giftNote,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.fields && typeof result.fields === "object") {
          setFieldErrors(result.fields);
        }
        throw new Error(result.error || "We could not submit your order.");
      }

      const order = {
        ...result.order,
        userId: user.id,
        accountEmail: user.email,
      };
      let existingOrders = [];
      let hasStorageWarning = false;
      try {
        const savedOrders = window.localStorage.getItem("rupayon-orders");
        const parsedOrders = savedOrders ? JSON.parse(savedOrders) : [];
        if (Array.isArray(parsedOrders)) {
          existingOrders = parsedOrders;
        } else {
          console.error("Saved orders data must be an array.");
          hasStorageWarning = true;
        }
      } catch (error) {
        console.error("Could not read saved orders from storage.", error);
        hasStorageWarning = true;
      }

      try {
        window.localStorage.setItem(
          "rupayon-orders",
          JSON.stringify([order, ...existingOrders]),
        );
      } catch (error) {
        console.error("Could not save the order to browser storage.", error);
        hasStorageWarning = true;
      }

      if (hasStorageWarning) {
        setStorageWarning(
          "The order request was accepted, but this browser could not save its order history.",
        );
      }
      setOrderConfirmation(order);
      clearCart();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not submit your order. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isHydrated || !isAuthHydrated) {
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

  if (orderConfirmation) {
    return (
      <section className="site-container min-h-[55vh] py-14">
        <div className="mx-auto max-w-2xl rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-6 text-center shadow-peony-md sm:p-10">
          <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary-fixed text-primary">
            <Icon className="size-7" name="check" />
          </span>
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Order Request Recorded
          </p>
          <h1 className="mt-2 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
            Thank you, {orderConfirmation.name}!
          </h1>
          <p className="mt-3 font-sans text-body-md text-on-surface-variant">
            Your reference number is{" "}
            <span className="font-semibold text-primary">
              {orderConfirmation.orderId}
            </span>
            . Our team will confirm dispatch details on{" "}
            <span className="font-medium text-on-surface">
              {orderConfirmation.phone}
            </span>
            .
          </p>
          <p className="mt-3 font-sans text-body-sm text-on-surface-variant">
            Your order details and tracking history are saved in this browser so
            you can check updates anytime.
          </p>
          {storageWarning ? (
            <p
              aria-live="polite"
              className="mt-4 rounded-xl border border-primary/30 bg-primary-fixed/60 px-4 py-3 text-left font-sans text-body-sm text-on-surface"
              role="status"
            >
              {storageWarning}
            </p>
          ) : null}

          <dl className="mt-6 divide-y divide-outline-variant/40 rounded-2xl border border-outline-variant/50 bg-surface-container-low/50 px-5 text-left font-sans text-body-sm">
            <div className="flex justify-between py-3">
              <dt className="text-on-surface-variant">Items</dt>
              <dd className="font-medium text-on-surface">
                {orderConfirmation.itemCount}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-on-surface-variant">Delivery Zone</dt>
              <dd className="font-medium text-on-surface">
                {orderConfirmation.deliveryLabel}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-on-surface-variant">Payment Method</dt>
              <dd className="font-medium text-on-surface">
                {orderConfirmation.paymentLabel}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="font-semibold text-on-surface">Total</dt>
              <dd className="font-bold text-primary">
                {formatPrice(orderConfirmation.total)}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button
              as={Link}
              href={`/track-order?id=${encodeURIComponent(orderConfirmation.orderId)}`}
            >
              Track My Order
            </Button>
            <Button as={Link} href="/shop" variant="soft">
              Continue Shopping
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="site-container min-h-[55vh] py-16">
        <h1 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
          Your bag is empty
        </h1>
        <p className="mt-4 font-sans text-body-md text-on-surface-variant">
          Add an item to your bag before proceeding to checkout.
        </p>
        <Button as={Link} className="mt-8" href="/shop" size="lg">
          Browse the collection
        </Button>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="site-container min-h-[55vh] py-12 lg:py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-6 text-center shadow-peony-sm sm:p-9">
          <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-lavender-light text-lavender">
            <Icon className="size-6" name="verified" />
          </span>
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Rupayon · Checkout
          </p>
          <h1 className="mt-2 font-display text-headline-lg font-semibold text-on-surface">
            Sign in to continue
          </h1>
          <p className="mx-auto mt-3 max-w-md font-sans text-body-md leading-relaxed text-on-surface-variant">
            Create an account or sign in before placing your order. Your bag will
            be waiting for you.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              onClick={() =>
                requestSignInForCheckout({ redirectTo: "/checkout" })
              }
              size="lg"
            >
              Sign In
            </Button>
            <Button
              onClick={() =>
                requestSignInForCheckout({
                  redirectTo: "/checkout",
                  tab: "register",
                })
              }
              size="lg"
              variant="lavender"
            >
              Create Account
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="site-container min-h-[55vh] py-12 lg:py-16">
      <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Rupayon · Checkout
      </p>
      <h1 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
        Delivery &amp; payment details
      </h1>
      <p className="mt-3 max-w-2xl font-sans text-body-md leading-relaxed text-on-surface-variant">
        Complete your delivery address and choose your preferred Bangladesh
        payment method.
      </p>

      <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)]">
        <form
          className="min-w-0 space-y-6 rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-peony-sm sm:p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              error={fieldErrors.name}
              htmlFor="checkout-name"
              label="Full name"
            >
              <input
                aria-invalid={Boolean(fieldErrors.name) || undefined}
                autoComplete="name"
                className={inputClassName}
                id="checkout-name"
                maxLength={100}
                minLength={2}
                name="name"
                onChange={(event) => {
                  clearFieldError("name");
                  setCustomer((prev) => ({ ...prev, name: event.target.value }));
                }}
                placeholder="Your name"
                required
                value={customer.name}
              />
            </FormField>

            <FormField
              error={fieldErrors.phone}
              htmlFor="checkout-phone"
              label="Phone number"
            >
              <input
                aria-invalid={Boolean(fieldErrors.phone) || undefined}
                autoComplete="tel"
                className={inputClassName}
                id="checkout-phone"
                name="phone"
                onChange={(event) => {
                  clearFieldError("phone");
                  setCustomer((prev) => ({ ...prev, phone: event.target.value }));
                }}
                placeholder="+880 1XXX-XXXXXX"
                required
                type="tel"
                value={customer.phone}
              />
            </FormField>
          </div>

          <FormField
            error={fieldErrors.email}
            htmlFor="checkout-email"
            label="Email address"
            optional
          >
            <input
              aria-invalid={Boolean(fieldErrors.email) || undefined}
              autoComplete="email"
              className={inputClassName}
              id="checkout-email"
              name="email"
              onChange={(event) => {
                clearFieldError("email");
                setCustomer((prev) => ({ ...prev, email: event.target.value }));
              }}
              placeholder="you@example.com"
              type="email"
              value={customer.email}
            />
          </FormField>

          <FormField
            error={fieldErrors.address}
            htmlFor="checkout-address"
            label="Full delivery address"
          >
            <textarea
              aria-invalid={Boolean(fieldErrors.address) || undefined}
              autoComplete="street-address"
              className={`${inputClassName} min-h-24 resize-y`}
              id="checkout-address"
              maxLength={500}
              minLength={8}
              name="address"
              onChange={(event) => {
                clearFieldError("address");
                setCustomer((prev) => ({
                  ...prev,
                  address: event.target.value,
                }));
              }}
              placeholder="House, road, area, district"
              required
              rows={3}
              value={customer.address}
            />
          </FormField>

          <div>
            <p className="mb-2.5 font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface">
              Delivery Zone
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  id: "insideDhaka",
                  title: "Inside Dhaka",
                  eta: "24–48 hours",
                  fee: siteConfig.deliveryCharges.insideDhaka,
                },
                {
                  id: "outsideDhaka",
                  title: "Outside Dhaka",
                  eta: "2–4 business days",
                  fee: siteConfig.deliveryCharges.outsideDhaka,
                },
              ].map((zone) => {
                const active = deliveryZone === zone.id;
                return (
                  <button
                    aria-pressed={active}
                    className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-primary bg-primary-fixed/40 ring-1 ring-primary"
                        : "border-outline-variant bg-surface hover:border-primary/50"
                    }`}
                    key={zone.id}
                    onClick={() => setDeliveryZone(zone.id)}
                    type="button"
                  >
                    <span>
                      <span className="block font-sans text-body-sm font-semibold text-on-surface">
                        {zone.title}
                      </span>
                      <span className="block font-sans text-label-sm text-on-surface-variant">
                        {zone.eta}
                      </span>
                    </span>
                    <span className="font-sans text-body-sm font-bold text-primary">
                      {freeDelivery ? "Free" : formatPrice(zone.fee)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface">
              Payment Method
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {paymentMethods.map((method) => {
                const active = paymentMethod === method.id;
                return (
                  <button
                    aria-pressed={active}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-primary bg-primary-fixed/40 ring-1 ring-primary"
                        : "border-outline-variant bg-surface hover:border-primary/50"
                    }`}
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    type="button"
                  >
                    <span className="block font-sans text-body-sm font-semibold text-on-surface">
                      {method.label}
                    </span>
                    <span className="mt-1 block font-sans text-[11px] leading-snug text-on-surface-variant">
                      {method.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <FormField
            error={fieldErrors.giftNote}
            htmlFor="checkout-gift-note"
            label="Gift card message"
            optional
          >
            <input
              aria-invalid={Boolean(fieldErrors.giftNote) || undefined}
              className={inputClassName}
              id="checkout-gift-note"
              onChange={(event) => {
                clearFieldError("giftNote");
                setGiftNote(event.target.value);
              }}
              placeholder="Write a personal note for your gift recipient..."
              maxLength={300}
              type="text"
              value={giftNote}
            />
          </FormField>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              className="w-full min-w-0 px-3 sm:w-auto sm:flex-none sm:px-7"
              disabled={isSubmitting}
              size="lg"
              type="submit"
            >
              <span className="hidden sm:inline">
                {isSubmitting
                  ? "Submitting order…"
                  : `Confirm Order · ${formatPrice(grandTotal)}`}
              </span>
              <span className="sm:hidden">
                {isSubmitting ? "Submitting…" : `Confirm · ${formatPrice(grandTotal)}`}
              </span>
              <Icon className="size-4" name="arrowRight" />
            </Button>

            {siteConfig.whatsappNumber ? (
              <Button
                as="a"
                className="w-full min-w-0 px-3 sm:w-auto sm:flex-none sm:px-7"
                href={buildWhatsappOrderUrl()}
                onClick={handleWhatsappOrderClick}
                rel="noopener noreferrer"
                size="lg"
                target="_blank"
                variant="lavender"
              >
                <Icon className="size-4" name="message" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">Order via WhatsApp</span>
              </Button>
            ) : null}
          </div>
          {submitError ? (
            <p
              aria-live="assertive"
              className="rounded-xl border border-primary/40 bg-primary-fixed/60 px-4 py-3 font-sans text-body-sm font-medium text-on-surface"
              role="alert"
            >
              {submitError}
            </p>
          ) : null}
        </form>

        <aside className="min-w-0 rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-peony-sm sm:p-6">
          <h2 className="font-display text-headline-sm font-semibold text-on-surface">
            Your selection
          </h2>
          <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
            {itemCount} {itemCount === 1 ? "piece" : "pieces"}
          </p>
          <div className="mt-5 divide-y divide-outline-variant/40 border-y border-outline-variant/40">
            {items.map((item) => (
              <div className="flex gap-3 py-4" key={item.cartKey || item.slug}>
                <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-surface-container-low">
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
                  {item.finish ? (
                    <p className="font-sans text-[11px] text-on-surface-variant">
                      {item.finish}
                    </p>
                  ) : null}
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

          <div className="mt-4 space-y-2 border-b border-outline-variant/40 pb-4 font-sans text-body-sm">
            <div className="flex items-center justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span className="font-medium text-on-surface">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-on-surface-variant">
              <span>Delivery</span>
              <span className="font-medium text-primary">
                {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
              </span>
            </div>
            {giftWrap ? (
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Ribbon gift box</span>
                <span className="font-medium text-primary">
                  {giftWrapFee === 0 ? "Free" : formatPrice(giftWrapFee)}
                </span>
              </div>
            ) : null}
          </div>

          <div className="mt-4 flex items-center justify-between font-sans text-body-md font-bold text-on-surface">
            <span>Total</span>
            <span className="text-primary">{formatPrice(grandTotal)}</span>
          </div>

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
