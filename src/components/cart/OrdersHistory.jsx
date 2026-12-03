"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { formatPrice } from "@/lib/utils";

const ORDERS_STORAGE_KEY = "rupayon-orders";

const timelineSteps = [
  { id: "received", label: "Order received" },
  { id: "confirmed", label: "Order confirmed" },
  { id: "packing", label: "Packing keepsake box" },
  { id: "dispatched", label: "Ready for dispatch" },
  { id: "delivered", label: "Delivered" },
];

const statusLabels = Object.fromEntries(
  timelineSteps.map((step) => [step.id, step.label]),
);

function formatOrderDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en-BD", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

export function OrdersHistory({ userId = "" }) {
  const searchParams = useSearchParams();
  const orderIdParam = searchParams.get("id") || "";
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState(orderIdParam);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearchTerm(orderIdParam);
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [orderIdParam]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            const validOrders = parsed.filter(
              (order) =>
                order &&
                typeof order === "object" &&
                typeof order.orderId === "string",
            );
            if (validOrders.length !== parsed.length) {
              console.error("Saved order history contains invalid entries.");
            }
            setOrders(validOrders);
          } else {
            console.error("Saved order history must be an array.");
            window.localStorage.removeItem(ORDERS_STORAGE_KEY);
          }
        }
      } catch (error) {
        console.error("Could not restore saved order history.", error);
        try {
          window.localStorage.removeItem(ORDERS_STORAGE_KEY);
        } catch (storageError) {
          console.error("Could not clear invalid order history.", storageError);
        }
      }
      setIsHydrated(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const accountOrders = userId
    ? orders.filter((order) => order.userId === userId)
    : orders;
  const filteredOrders = accountOrders.filter((order) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      order.orderId?.toLowerCase().includes(q) ||
      order.phone?.toLowerCase().includes(q) ||
      order.name?.toLowerCase().includes(q)
    );
  });

  if (!isHydrated) {
    return (
      <section className="site-container min-h-[55vh] py-16" role="status">
        Loading order history…
      </section>
    );
  }

  return (
    <section className="bg-surface py-12 lg:py-16">
      <div className="site-container min-h-[55vh]">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-outline-variant/50 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Rupayon · Order Tracker
            </p>
            <h1 className="mt-1 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
              Track an Order
            </h1>
            <p className="mt-2 font-sans text-body-md text-on-surface-variant">
              Search for an order ID or phone number in this browser’s order history.
            </p>
          </div>

          {accountOrders.length > 0 ? (
            <div className="relative w-full md:w-72">
              <Icon
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant"
                name="search"
              />
              <input
                aria-label="Filter orders by order ID or phone"
                className="w-full rounded-full border border-outline-variant bg-surface-container-lowest py-2.5 pl-10 pr-4 font-sans text-body-sm text-on-surface outline-none focus:border-primary"
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Order ID or phone number"
                type="search"
                value={searchTerm}
              />
            </div>
          ) : null}
        </div>

        {accountOrders.length === 0 ? (
          <div className="rounded-3xl border border-outline-variant/70 bg-surface-container-lowest px-6 py-16 text-center shadow-peony-sm">
            <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-lavender-light text-lavender">
              <Icon className="size-6" name="package" />
            </span>
            <h2 className="font-display text-headline-sm font-semibold text-on-surface">
              No orders placed yet
            </h2>
            <p className="mx-auto mt-2 max-w-md font-sans text-body-sm text-on-surface-variant">
              Once you confirm an order at checkout, your order reference and
              keepsake packaging status will appear here.
            </p>
            <Button as={Link} className="mt-6" href="/shop">
              <span>Start Shopping</span>
              <Icon className="size-4" name="arrowRight" />
            </Button>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-3xl border border-outline-variant/60 bg-surface-container-lowest p-10 text-center">
            <p className="font-display text-headline-sm font-semibold text-on-surface">
              No matching order found
            </p>
            <Button
              className="mt-4"
              onClick={() => setSearchTerm("")}
              size="sm"
              variant="soft"
            >
              Show All Orders
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <article
                className="rounded-3xl border border-outline-variant/80 bg-surface-container-lowest p-6 shadow-peony-sm"
                key={order.orderId}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant/40 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-headline-sm font-semibold text-on-surface">
                        {order.orderId}
                      </h2>
                      <Badge variant="soft">
                        {statusLabels[order.status] || "Order received"}
                      </Badge>
                    </div>
                    <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
                      Placed {formatOrderDate(order.createdAt)} ·{" "}
                      {order.deliveryLabel} ·{" "}
                      {order.paymentLabel}
                    </p>
                    <p className="mt-1 font-sans text-label-sm text-on-surface-variant">
                      Status updated {formatOrderDate(order.updatedAt || order.createdAt)}
                    </p>
                  </div>
                  <p className="font-display text-headline-sm font-semibold text-primary">
                    {Number.isFinite(order.total) && order.total >= 0
                      ? formatPrice(order.total)
                      : "—"}
                  </p>
                </div>

                <div className="my-5 grid gap-3 sm:grid-cols-3">
                  {timelineSteps.map((step, index) => {
                    const activeIndex = timelineSteps.findIndex(
                      (status) => status.id === order.status,
                    );
                    const currentIndex = activeIndex < 0 ? 0 : activeIndex;
                    const completed = index < currentIndex;
                    const current = index === currentIndex;
                    const event = order.statusHistory?.find(
                      (entry) => entry.status === step.id,
                    );
                    return (
                      <div
                        className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 ${
                          completed || current
                            ? "border-primary/30 bg-primary-fixed/40 text-on-surface"
                            : "border-outline-variant/60 bg-surface text-on-surface-variant"
                        }`}
                        key={step.id}
                      >
                        <span
                          className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            completed || current
                              ? "bg-primary text-on-primary"
                              : "bg-outline-variant/60 text-on-surface-variant"
                          }`}
                        >
                          {completed ? "✓" : index + 1}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-sans text-body-sm font-medium">
                            {step.label}
                            {current ? " · Current" : ""}
                          </span>
                          {event?.timestamp ? (
                            <span className="block font-sans text-label-sm text-on-surface-variant">
                              {formatOrderDate(event.timestamp)}
                            </span>
                          ) : null}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {order.items?.length ? (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {order.items.map((item) => (
                      <Link
                        className="flex items-center gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container-low/40 p-2.5 transition hover:border-primary/40"
                        href={`/products/${item.slug}`}
                        key={`${order.orderId}-${item.slug}-${item.finish}`}
                      >
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-surface-container-low">
                          <Image
                            alt={item.title}
                            className="object-cover"
                            fill
                            sizes="48px"
                            src={item.image}
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-display text-sm font-semibold text-on-surface">
                            {item.title}
                          </span>
                          <span className="block font-sans text-[11px] text-on-surface-variant">
                            {item.finish || "Standard"} · Qty {item.quantity}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
