"use client";

import Link from "next/link";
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
    <section aria-labelledby="reviews-title" className="py-12 sm:py-16">
      <div className="site-container">
        <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
          From the catalogue
        </p>
        <h2 className="mt-1 font-display text-headline-lg font-semibold text-on-surface" id="reviews-title">
          Customer reviews
        </h2>
        {isLoading ? (
          <p className="mt-5 text-body-sm text-on-surface-variant">Loading customer reviews…</p>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-peony-sm" key={review.reviewKey}>
                <p className="font-sans text-label-sm font-semibold text-primary">
                  {review.rating.toFixed(1)} / 5
                </p>
                <blockquote className="mt-3 font-sans text-body-sm leading-relaxed text-on-surface">
                  “{review.comment}”
                </blockquote>
                <p className="mt-4 font-sans text-label-sm text-on-surface-variant">
                  {review.reviewerName} ·{" "}
                  <Link className="text-primary hover:underline" href={`/products/${review.productId}`}>
                    {review.productTitle}
                  </Link>
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
