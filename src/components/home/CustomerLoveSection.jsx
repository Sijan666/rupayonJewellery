import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { customerReviews, lookbookGallery } from "@/constants/shop";
import { formatPrice } from "@/lib/utils";

export function CustomerLoveSection() {
  return (
    <section
      className="border-t border-outline-variant/50 bg-gradient-to-b from-lavender-light/30 via-surface to-primary-fixed/25 py-12 sm:py-space-xl"
      id="community"
    >
      <div className="site-container">
        <SectionHeading
          description="Real stories and everyday styling moments from girls wearing Rupayon across Bangladesh."
          eyebrow="Rupayon Girls"
          title="Seen & loved in real life"
        />

        <div className="mb-8 grid grid-cols-2 gap-3 sm:mb-10 sm:gap-4 lg:grid-cols-4">
          {lookbookGallery.map((look) => (
            <Link
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-container-low shadow-peony-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-peony-md sm:rounded-3xl"
              href={`/products/${look.slug}`}
              key={look.slug}
            >
              <Image
                alt={look.title}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                fill
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 50vw"
                src={look.image}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-on-surface/75 via-on-surface/15 to-transparent"
              />
              <Badge
                className="absolute left-2.5 top-2.5 px-2.5 py-0.5 text-[9px] sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[10px]"
                variant="glass"
              >
                {look.caption || look.subtitle}
              </Badge>
              <div className="absolute inset-x-2 bottom-2 rounded-xl border border-surface-bright/30 bg-surface-bright/92 p-2.5 backdrop-blur-md transition group-hover:bg-surface-bright sm:inset-x-3.5 sm:bottom-3.5 sm:rounded-2xl sm:p-3">
                <p className="truncate font-display text-xs font-semibold text-on-surface sm:text-sm">
                  {look.title}
                </p>
                <div className="mt-0.5 flex items-center justify-between font-sans text-[11px] sm:text-label-sm">
                  <span className="font-bold text-primary">
                    {formatPrice(look.price)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-semibold uppercase tracking-wider text-primary sm:gap-1">
                    <span>Shop</span>
                    <Icon className="size-3 sm:size-3.5" name="arrowRight" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid gap-4 sm:gap-space-lg md:grid-cols-3">
          {customerReviews.map((review) => (
            <article
              className="flex flex-col justify-between rounded-2xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-lavender-sm sm:rounded-3xl sm:p-6"
              key={review.name}
            >
              <div>
                <div
                  aria-label="5 out of 5 stars"
                  className="mb-3 flex items-center gap-1 text-primary"
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Icon
                      className="size-4 fill-current"
                      key={starIndex}
                      name="star"
                    />
                  ))}
                </div>
                <p className="font-sans text-body-sm leading-relaxed text-on-surface sm:text-body-md">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-4 border-t border-outline-variant/40 pt-4 sm:mt-5">
                <p className="font-display text-base font-semibold text-on-surface">
                  {review.name}
                </p>
                <p className="font-sans text-label-sm text-on-surface-variant">
                  {review.city}
                </p>
                <Link
                  className="mt-2 inline-flex items-center gap-1 font-sans text-label-sm font-semibold uppercase tracking-wider text-primary hover:underline"
                  href={`/products/${review.productSlug}`}
                >
                  <span>{review.productTitle || "View Piece"}</span>
                  <Icon className="size-3.5" name="arrowRight" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
