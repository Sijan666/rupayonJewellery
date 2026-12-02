import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductInfoAccordion } from "@/components/products/ProductInfoAccordion";
import { ProductPurchaseActions } from "@/components/products/ProductPurchaseActions";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { products } from "@/constants/shop";
import { siteConfig } from "@/constants/site";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: `${product.title} | ${siteConfig.name}`,
      description: product.description,
      siteName: siteConfig.name,
      locale: "en_BD",
      type: "website",
      images: [product.image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} | ${siteConfig.name}`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default function ProductPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="site-container min-h-[60vh] py-16 font-sans text-body-md text-on-surface-variant">
          Loading product details…
        </div>
      }
    >
      <ProductPageContent params={params} />
    </Suspense>
  );
}

async function ProductPageContent({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((item) => item.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category),
    )
    .slice(0, 4);
  const specifications = Array.isArray(product.specifications)
    ? product.specifications
    : Object.entries(product.specs || {}).map(([label, value]) => ({
        label,
        value,
      }));

  return (
    <div className="bg-surface py-10 sm:py-14">
      <div className="site-container">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-sans text-label-sm text-on-surface-variant">
            <li>
              <Link className="cursor-pointer hover:text-primary" href="/shop">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                className="cursor-pointer hover:text-primary"
                href={`/shop?category=${product.category}`}
              >
                {product.categoryLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-primary">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <ProductGallery
            images={product.gallery || (product.image ? [product.image] : [])}
            label={product.label}
            title={product.title}
          />

          <div className="py-2 lg:py-4">
            <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Rupayon · {product.categoryLabel} · {product.occasion}
            </p>
            <h1 className="font-display text-display-md font-semibold leading-tight text-on-surface">
              {product.title}
            </h1>
            <p className="mt-4 font-sans text-body-lg leading-relaxed text-on-surface-variant">
              {product.description}
            </p>

            <div className="mt-6 border-y border-outline-variant/50 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-headline-md font-semibold text-primary">
                  {formatPrice(product.price)}
                </p>
                <Badge className="px-3 py-1 tracking-wider" variant="soft">
                  <Icon className="size-3.5" name="check" />
                  <span>In stock · Ready to ship</span>
                </Badge>
              </div>
              <p className="mt-2 font-sans text-body-sm text-on-surface-variant">
                Includes complimentary keepsake pouch · Free delivery on orders
                over ৳2,000.
              </p>
            </div>

            <ProductPurchaseActions product={product} />

            <div className="mt-8 grid gap-3 rounded-2xl border border-outline-variant/60 bg-surface-container-low/70 p-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" name="truck" />
                <div className="font-sans text-body-sm">
                  <p className="font-semibold text-on-surface">Fast Delivery</p>
                  <p className="text-on-surface-variant">
                    Dhaka 24–48h · Outside 2–4 days
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" name="gift" />
                <div className="font-sans text-body-sm">
                  <p className="font-semibold text-on-surface">Gift Ready</p>
                  <p className="text-on-surface-variant">
                    Optional ribbon box & gift note
                  </p>
                </div>
              </div>
            </div>

            <ProductInfoAccordion specifications={specifications || []} />

            <Link
              className="mt-7 inline-flex cursor-pointer items-center gap-2 font-sans text-label-md font-semibold uppercase tracking-wider text-primary hover:underline"
              href="/shop"
            >
              <span aria-hidden="true">←</span>
              Back to Shop All
            </Link>
          </div>
        </div>

        <RelatedProducts products={relatedProducts} />
      </div>
    </div>
  );
}
