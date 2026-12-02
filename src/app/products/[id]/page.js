import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductInfoAccordion } from "@/components/products/ProductInfoAccordion";
import { ProductPurchaseActions } from "@/components/products/ProductPurchaseActions";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { fetchJewelleryProductById } from "@/lib/dummyjson";
import { createPageMetadata } from "@/constants/site";
import { formatPrice } from "@/lib/utils";

function formatReviewDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await fetchJewelleryProductById(id);
  if (!product) {
    return { title: "Product not found" };
  }
  return createPageMetadata(product.title, product.description);
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await fetchJewelleryProductById(id);

  if (!product) {
    notFound();
  }

  const specifications = Object.entries(product.specs || {}).map(
    ([label, value]) => ({
      label: label.replace(/([A-Z])/g, " $1"),
      value: value || "Not specified",
    }),
  );

  return (
    <div className="bg-surface pt-10 pb-28 sm:py-14">
      <div className="site-container">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 font-sans text-label-sm text-on-surface-variant">
            <li><Link className="hover:text-primary" href="/shop">Shop</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate text-primary">{product.title}</li>
          </ol>
        </nav>

        <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.gallery} label={product.label} title={product.title} />
          <div className="py-2 lg:py-4">
            <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {product.categoryLabel}
            </p>
            <h1 className="font-display text-headline-lg font-semibold leading-tight text-on-surface sm:text-display-md">
              {product.title}
            </h1>
            <p className="mt-4 font-sans text-body-lg leading-relaxed text-on-surface-variant">
              {product.description || "Product details are not available."}
            </p>
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-y border-outline-variant/50 py-5">
              <div className="flex items-baseline gap-3">
                <p className="font-display text-headline-md font-semibold text-primary">
                  {formatPrice(product.price)}
                </p>
                {product.compareAtPrice ? (
                  <p className="font-sans text-body-sm text-on-surface-variant line-through">
                    {formatPrice(product.compareAtPrice)}
                  </p>
                ) : null}
              </div>
              <Badge variant="soft">
                {product.availabilityStatus}
              </Badge>
            </div>
            <p className="mt-2 font-sans text-body-sm text-on-surface-variant">
              Rating {product.rating.toFixed(1)} / 5 ·{" "}
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </p>
            <ProductPurchaseActions product={product} />
            <ProductInfoAccordion specifications={specifications} />
          </div>
        </div>

        {product.reviews.length > 0 ? (
          <section aria-labelledby="product-reviews" className="mt-16 border-t border-outline-variant/60 pt-10">
            <h2 className="font-display text-headline-lg font-semibold text-on-surface" id="product-reviews">
              Customer reviews
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {product.reviews.map((review, index) => (
                <article className="rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-5" key={`${review.reviewerName}-${index}`}>
                  <p className="flex items-center gap-1 font-sans text-body-sm font-semibold text-primary">
                    <Icon className="size-4" name="sparkles" />
                    {review.rating.toFixed(1)} / 5
                  </p>
                  <p className="mt-3 font-sans text-body-sm leading-relaxed text-on-surface">
                    {review.comment}
                  </p>
                  <p className="mt-4 font-sans text-label-sm text-on-surface-variant">
                    {review.reviewerName}{review.date ? ` · ${formatReviewDate(review.date)}` : ""}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <Link className="mt-10 inline-flex font-sans text-label-md font-semibold uppercase tracking-wider text-primary hover:underline" href="/shop">
          Back to shop
        </Link>
      </div>
    </div>
  );
}
