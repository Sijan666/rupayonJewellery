import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FloralWatermark } from "@/components/ui/FloralMotif";
import { Icon } from "@/components/ui/Icon";
import { formatPrice } from "@/lib/utils";

const heroTrust = [
  { icon: "sparkles", label: "Curated for your glow" },
  { icon: "heart", label: "Lightweight comfort" },
  { icon: "gift", label: "Gift-ready keepsakes" },
];

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-surface via-primary-fixed/25 to-lavender-light/35 py-space-xl lg:py-24"
      id="hero"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-28 size-[28rem] rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 size-[32rem] rounded-full bg-lavender/25 blur-3xl"
      />
      <FloralWatermark className="pointer-events-none absolute -right-24 -top-12 size-[28rem] text-lavender/20" />

      <div className="site-container relative z-10">
        <div className="grid items-center gap-space-xl lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <Badge
              className="mb-space-md px-4 py-1.5 tracking-[0.2em]"
              variant="glass"
            >
              <Icon className="size-3.5 text-primary" name="sparkles" />
              <span>Peony &amp; Lavender Edit</span>
            </Badge>

            <h1 className="mb-space-md font-display text-display-md leading-[1.1] text-on-surface lg:text-display-lg">
              A little colour,{" "}
              <span className="bg-gradient-to-r from-primary to-lavender bg-clip-text font-normal italic text-transparent">
                a lot
              </span>{" "}
              of sparkle.
            </h1>
            <p className="mb-space-lg max-w-xl font-sans text-body-lg leading-relaxed text-on-surface-variant">
              Discover expressive, feminine jewellery with playful pastels,
              artisan-inspired details, and effortless charm for everyday wear,
              festive celebrations, and thoughtful gifting.
            </p>

            <div className="mb-space-xl flex w-full flex-wrap items-center gap-space-md sm:w-auto">
              <Button as={Link} href="/shop" size="lg">
                <span>Explore Collection</span>
                <Icon className="size-4" name="arrowUpRight" />
              </Button>
              <Button
                as={Link}
                href="/shop?occasion=Bridal%20%26%20Biye"
                size="lg"
                variant="soft"
              >
                <span>Bridal &amp; Festive Edit</span>
                <Icon className="size-4" name="arrowUpRight" />
              </Button>
            </div>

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
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:ml-auto lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rotate-2 scale-[1.01] rounded-t-[16rem] rounded-b-3xl border border-lavender/50"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[15rem] rounded-b-3xl border-2 border-primary/25 bg-surface-container-high shadow-peony-lg">
              <Image
                alt="South Asian woman in pastel blush silk wearing pearl-and-rose-gold chandbali earrings and a statement choker"
                className="object-cover object-top"
                fill
                loading="eager"
                sizes="(min-width: 1024px) 48vw, (min-width: 640px) 80vw, 100vw"
                src="/images/hero-editorial.jpg"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-on-surface/35 via-transparent to-transparent"
              />
            </div>

            <div className="absolute -bottom-5 left-2 flex items-center gap-3 rounded-2xl border border-surface-bright/40 bg-gradient-to-r from-primary to-lavender px-4 py-3 text-on-primary shadow-peony-cta sm:left-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-bright/20 text-on-primary backdrop-blur-sm">
                <Icon className="size-5" name="award" />
              </span>
              <span>
                <span className="block font-sans text-label-sm uppercase tracking-widest text-primary-fixed">
                  Made for your moments
                </span>
                <span className="font-display text-sm font-semibold tracking-wide">
                  Pretty finishing touches
                </span>
              </span>
            </div>

            <div className="absolute right-3 top-10 hidden items-center gap-2 rounded-full border border-outline-variant/80 bg-surface-bright/90 px-4 py-2 shadow-lg backdrop-blur-md sm:flex">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              <span className="font-sans text-label-sm font-medium uppercase tracking-wider text-on-surface">
                Wearable little treasures
              </span>
            </div>

            <Link
              className="group absolute -right-2 bottom-14 hidden items-center gap-3 rounded-2xl border border-outline-variant/80 bg-surface-bright/92 p-2.5 pr-4 shadow-lavender-md backdrop-blur-md transition hover:-translate-y-0.5 hover:border-primary/50 sm:flex"
              href="/products/pearl-garden-statement-choker"
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-surface-container-low">
                <Image
                  alt="Pearl Garden Statement Choker"
                  className="object-cover"
                  fill
                  sizes="48px"
                  src="/images/jewellery-set.jpg"
                />
              </span>
              <span>
                <span className="block font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">
                  Featured Pick
                </span>
                <span className="block font-display text-sm font-semibold text-on-surface group-hover:text-primary">
                  Pearl Garden Choker
                </span>
                <span className="block font-sans text-label-sm font-bold text-on-surface-variant">
                  {formatPrice(2450)}
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
