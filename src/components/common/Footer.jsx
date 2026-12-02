"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FloralWatermark } from "@/components/ui/FloralMotif";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/constants/site";

const footerGroups = [
  {
    title: "Shop Curations",
    links: [
      { label: "Shop All Jewellery", href: "/shop" },
      { label: "Chokers & Necklaces", href: "/shop?category=statement-necklaces" },
      { label: "Jhumka & Earrings", href: "/shop?category=earrings-jhumkas" },
      { label: "Bridal & Festive Sets", href: "/shop?category=gifts-sets" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Shipping & Delivery", href: "/#how-to-order" },
      { label: "7-Day Exchange Policy", href: "/#craft" },
      { label: "Jewellery Care Guide", href: "/#craft" },
      { label: "Track Order", href: "/orders" },
    ],
  },
];

const paymentMethods = ["Cash on Delivery", "bKash", "Nagad"];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden border-t border-outline-variant bg-gradient-to-b from-surface-container via-surface-container-high/70 to-lavender-light pb-8 pt-space-xl text-on-surface">
      <FloralWatermark className="pointer-events-none absolute -right-16 -top-16 size-72 text-primary/[0.08]" />
      <FloralWatermark className="pointer-events-none absolute -left-20 bottom-0 size-64 text-lavender/[0.14]" />

      <div className="site-container relative z-10">
        <div className="grid gap-space-xl border-b border-outline-variant/80 pb-space-xl md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start">
            <Link className="mb-4 flex items-center gap-3" href="/#hero">
              <span className="flex size-9 items-center justify-center rounded-full border border-primary/40 bg-surface-bright/80 font-display text-base font-semibold leading-none text-primary shadow-xs">
                R
              </span>
              <span className="flex flex-col">
                <span className="font-display text-lg font-bold leading-none tracking-[0.22em] text-on-surface">
                  RUPAYON
                </span>
                <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.3em] text-primary">
                  {siteConfig.descriptor}
                </span>
              </span>
            </Link>
            <p className="mb-4 max-w-xs font-sans text-body-sm leading-relaxed text-on-surface-variant">
              Feminine, artisan-inspired jewellery crafted in small batches with
              freshwater pearls, kundan, and pastel meenakari for Bangladesh.
            </p>
            <div className="space-y-1 font-sans text-body-sm text-on-surface-variant">
              <p className="font-medium text-on-surface">{siteConfig.studioAddress}</p>
              <p>{siteConfig.supportPhone} · {siteConfig.businessHours}</p>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="flex flex-col" key={group.title}>
              <h2 className="mb-4 font-sans text-label-md font-semibold uppercase tracking-widest text-on-surface">
                {group.title}
              </h2>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      className="font-sans text-body-sm text-on-surface-variant transition-colors hover:text-primary"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col">
            <h2 className="mb-3 font-sans text-label-md font-semibold uppercase tracking-widest text-on-surface">
              Boutique Notes &amp; Offers
            </h2>
            <p className="mb-3 font-sans text-body-sm leading-relaxed text-on-surface-variant">
              Receive early access to festive edits and studio restocks.
            </p>
            {subscribed ? (
              <p className="rounded-2xl border border-primary/25 bg-primary-fixed/60 px-4 py-3 font-sans text-body-sm font-medium text-primary">
                Thank you for joining the Rupayon list!
              </p>
            ) : (
              <form className="space-y-2.5" onSubmit={handleSubscribe}>
                <FormField htmlFor="footer-newsletter" label="Email address">
                  <input
                    className={inputClassName}
                    id="footer-newsletter"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                  />
                </FormField>
                <Button className="w-full" size="sm" type="submit">
                  <span>Subscribe</span>
                  <Icon className="size-3.5" name="arrowRight" />
                </Button>
              </form>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {paymentMethods.map((method) => (
                <Badge key={method} variant="glass">
                  {method}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-body-sm text-on-surface-variant">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
          <Link
            className="font-sans text-label-sm font-medium uppercase tracking-widest text-on-surface-variant transition-colors hover:text-primary"
            href="/#contact"
          >
            Message Concierge
          </Link>
        </div>
      </div>
    </footer>
  );
}
