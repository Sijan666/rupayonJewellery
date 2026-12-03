"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { useProducts } from "@/lib/useProducts";

export function CustomerReviews() {
  const { products, isLoading, error } = useProducts();
  const reviews = products
    .flatMap((product) =>
      (product.reviews || []).map((review, index) => ({
        ...review,
        productId: product.id,
        productTitle: product.title,
        reviewKey: `${product.id}-${index}`,
      })),
    )
    .slice(0, 3);

  if (error || (!isLoading && reviews.length === 0)) {
    return null;
  }

  return (
    <section
      aria-labelledby="reviews-title"
      className="relative overflow-hidden bg-linear-to-b from-surface via-lavender-light/20 to-surface py-14 sm:py-space-xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 size-104 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="site-container relative z-10">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <Reveal yOffset={16}>
            <div>
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-primary">
                <Icon className="size-4" name="sparkles" />
                <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em]">
                  Client Stories
                </span>
              </div>
              <h2
                className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md"
                id="reviews-title"
              >
                Worn & loved
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.12} yOffset={14}>
            <p className="max-w-md font-sans text-body-sm text-on-surface-variant sm:text-body-md">
              Verified impressions from our live product catalogue.
            </p>
          </Reveal>
        </div>

        {isLoading ? (
          <p className="py-8 text-center font-sans text-body-md text-on-surface-variant">
            Loading customer reviews…
          </p>
        ) : (
          <StaggerGroup
            className="grid gap-5 md:grid-cols-3 lg:gap-6"
            staggerDelay={0.14}
          >
            {reviews.map((review) => {
              const roundedRating = Math.round(review.rating || 5);
              const initial = (review.reviewerName || "C").charAt(0).toUpperCase();

              return (
                <StaggerItem className="flex" key={review.reviewKey}>
                  <article className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-outline-variant/70 bg-surface-bright/90 p-6 shadow-peony-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lavender-md sm:p-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-2 select-none font-display text-7xl leading-none text-lavender/25 transition-transform duration-500 group-hover:scale-110"
                    >
                      &rdquo;
                    </span>
                    <div>

                      <div className="flex items-center gap-1 text-primary">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Icon
                            className={`size-4 ${
                              i < roundedRating
                                ? "fill-primary text-primary"
                                : "text-outline-variant"
                            }`}
                            key={i}
                            name="star"
                          />
                        ))}
                        <span className="ml-1.5 font-sans text-label-sm font-semibold text-on-surface-variant">
                          {review.rating.toFixed(1)}
                        </span>
                      </div>

                      <blockquote className="relative z-10 mt-5 font-display text-lg font-medium italic leading-relaxed text-on-surface">
                        “{review.comment}”
                      </blockquote>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-outline-variant/50 pt-4">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary-fixed to-lavender-light font-display text-sm font-bold text-primary">
                        {initial}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-sans text-label-md font-semibold text-on-surface">
                          {review.reviewerName}
                        </p>
                        <Link
                          className="mt-0.5 inline-flex max-w-full items-center gap-1 font-sans text-label-sm font-medium text-primary transition hover:text-lavender"
                          href={`/products/${review.productId}`}
                        >
                          <span className="truncate">{review.productTitle}</span>
                          <Icon className="size-3 shrink-0" name="arrowUpRight" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        )}
      </div>
    </section>
  );
}