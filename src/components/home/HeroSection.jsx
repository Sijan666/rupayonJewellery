"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FloralWatermark } from "@/components/ui/FloralMotif";
import { Icon } from "@/components/ui/Icon";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";
import { formatPrice } from "@/lib/utils";
import { useProducts } from "@/lib/useProducts";

const heroTrust = [
  { icon: "sparkles", label: "Live product catalogue" },
  { icon: "eye", label: "Source-listed reviews" },
  { icon: "check", label: "Current availability" },
];

export function HeroSection() {
  const { products } = useProducts();
  const featuredProduct = products[0];

  return (
    <section
      className="relative overflow-hidden bg-linear-to-b from-surface via-primary-fixed/25 to-lavender-light/35 py-space-xl lg:py-24"
      id="hero"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-28 size-112 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 size-128 rounded-full bg-lavender/25 blur-3xl"
      />
      <FloralWatermark className="pointer-events-none absolute -right-24 -top-12 size-112 text-lavender/20" />

      <div className="site-container relative z-10">
        <div className="grid items-center gap-space-xl lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <Reveal delay={0.05} yOffset={14}>
              <Badge
                className="mb-space-md px-4 py-1.5 tracking-[0.2em]"
                variant="glass"
              >
                <Icon className="size-3.5 text-primary" name="sparkles" />
                <span>Rupayon Jewellery</span>
              </Badge>
            </Reveal>

            <Reveal delay={0.15} yOffset={20}>
              <h1 className="mb-space-md font-display text-headline-lg leading-[1.1] text-on-surface sm:text-display-md lg:text-display-lg">
                A little detail,{" "}
                <span className="bg-linear-to-r from-primary to-lavender bg-clip-text font-normal italic text-transparent">
                  a lot
                </span>{" "}
                lasting style.
              </h1>
            </Reveal>

            <Reveal delay={0.25} yOffset={18}>
              <p className="mb-space-lg max-w-xl font-sans text-body-lg leading-relaxed text-on-surface-variant">
                Explore jewellery and watches selected from a live product catalogue, with clear details and customer reviews.
              </p>
            </Reveal>

            <Reveal className="mb-space-xl w-full sm:w-auto" delay={0.35} yOffset={16}>
              <div className="flex w-full flex-wrap items-center gap-space-md sm:w-auto">
                <Button as={Link} href="/shop" size="lg">
                  <span>Shop the collection</span>
                  <Icon className="size-4" name="arrowUpRight" />
                </Button>
              </div>
            </Reveal>

            <Reveal className="w-full" delay={0.45} yOffset={14}>
              <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-3 border-t border-outline-variant/60 pt-space-md text-on-surface-variant">
                {heroTrust.map((item) => (
                  <div className="inline-flex items-center gap-2" key={item.label}>
                    <Icon
                      className="size-4 shrink-0 text-primary"
                      name={item.icon}
                    />
                    <span className="font-sans text-label-sm font-medium uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:ml-auto lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rotate-2 scale-[1.01] rounded-t-[16rem] rounded-b-3xl border border-lavender/50"
            />
            <ImageReveal
              className="relative aspect-4/5 rounded-t-[15rem] rounded-b-3xl border-2 border-primary/25 bg-surface-container-high shadow-peony-lg"
              delay={0.2}
            >
              <Image
                alt="South Asian woman in pastel blush silk wearing pearl-and-rose-gold chandbali earrings and a statement choker"
                className="object-cover object-top"
                fill
                loading="eager"
                preload
                sizes="(min-width: 1024px) 48vw, (min-width: 640px) 80vw, 100vw"
                src="/images/hero-editorial.jpg"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-on-surface/35 via-transparent to-transparent"
              />
            </ImageReveal>

            <Reveal
              className="absolute -bottom-5 left-2 sm:left-4"
              delay={0.5}
              yOffset={16}
            >
              <div className="flex items-center gap-3 rounded-2xl border border-surface-bright/40 bg-linear-to-r from-primary to-lavender px-4 py-3 text-on-primary shadow-peony-cta">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-bright/20 text-on-primary backdrop-blur-sm">
                  <Icon className="size-5" name="award" />
                </span>
                <span>
                  <span className="block font-sans text-label-sm uppercase tracking-widest text-primary-fixed">
                    A considered edit
                  </span>
                  <span className="font-display text-sm font-semibold tracking-wide">
                    Jewellery, made discoverable
                  </span>
                </span>
              </div>
            </Reveal>

            <Reveal
              className="absolute right-3 top-10 hidden sm:block"
              delay={0.55}
              yOffset={12}
            >
              <div className="flex items-center gap-2 rounded-full border border-outline-variant/80 bg-surface-bright/90 px-4 py-2 shadow-lg backdrop-blur-md">
                <span className="size-2 animate-pulse rounded-full bg-primary" />
                <span className="font-sans text-label-sm font-medium uppercase tracking-wider text-on-surface">
                  Live product details
                </span>
              </div>
            </Reveal>

            <Reveal
              className="absolute -right-2 bottom-14 hidden sm:block"
              delay={0.65}
              yOffset={16}
            >
              <Link
                className="group flex items-center gap-3 rounded-2xl border border-outline-variant/80 bg-surface-bright/92 p-2.5 pr-4 shadow-lavender-md backdrop-blur-md transition hover:border-primary/50"
                href={featuredProduct ? `/products/${featuredProduct.id}` : "/shop"}
              >
                {featuredProduct ? (
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-surface-container-low">
                    <Image
                      alt={featuredProduct.title}
                      className="object-cover"
                      fill
                      sizes="48px"
                      src={featuredProduct.image}
                    />
                  </span>
                ) : null}
                <span>
                  <span className="block font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">
                    Featured Pick
                  </span>
                  <span className="block max-w-40 truncate font-display text-sm font-semibold text-on-surface group-hover:text-primary">
                    {featuredProduct?.title || "Explore the collection"}
                  </span>
                  <span className="block font-sans text-label-sm font-bold text-on-surface-variant">
                    {featuredProduct
                      ? `View product · ${formatPrice(featuredProduct.price)}`
                      : "Live collection"}
                  </span>
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}