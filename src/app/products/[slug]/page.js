import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPurchaseActions } from "@/components/products/ProductPurchaseActions";
import { bestSellers } from "@/constants/shop";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return bestSellers.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = bestSellers.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = bestSellers.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-surface py-10 sm:py-14">
      <div className="site-container">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-sans text-label-sm text-on-surface-variant">
            <li>
              <Link
                className="cursor-pointer hover:text-primary"
                href="/#bestsellers"
              >
                The Collection
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-primary">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-outline-variant/50 bg-surface-container-low shadow-sm">
            <Image
              alt={product.title}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              src={product.image}
            />
            <span className="absolute left-4 top-4 rounded-sm bg-[#0B2B26] px-3 py-1.5 font-sans text-label-sm font-semibold uppercase tracking-widest text-primary-fixed">
              {product.label}
            </span>
          </div>

          <div className="py-2 lg:py-8">
            <p className="mb-3 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Rupayon · Curated jewellery
            </p>
            <h1 className="font-display text-display-md font-semibold leading-tight text-on-surface">
              {product.title}
            </h1>
            <p className="mt-4 font-sans text-body-lg leading-relaxed text-on-surface-variant">
              {product.description}
            </p>

            <div className="mt-7 border-y border-outline-variant/50 py-5">
              <p className="font-display text-headline-md font-semibold text-primary">
                {formatPrice(product.price)}
              </p>
              <p className="mt-1 font-sans text-body-sm leading-relaxed text-on-surface-variant">
                Sample price in Bangladeshi taka. Final prices and delivery
                details will be confirmed before launch.
              </p>
            </div>

            <ProductPurchaseActions product={product} />

            <div className="mt-8 rounded-sm border border-primary-container/35 bg-surface-container-low p-4">
              <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
                This is a checkout preview. Adding an item to your bag does not
                place an order or collect payment.
              </p>
            </div>

            <div className="mt-9">
              <h2 className="mb-3 font-display text-headline-sm font-semibold text-on-surface">
                Product details
              </h2>
              <dl className="divide-y divide-outline-variant/40 border-y border-outline-variant/40">
                {product.specifications.map((specification) => (
                  <div
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 py-3 font-sans text-body-sm"
                    key={specification.label}
                  >
                    <dt className="text-on-surface-variant">
                      {specification.label}
                    </dt>
                    <dd className="font-medium text-on-surface">
                      {specification.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <Link
              className="mt-7 inline-flex cursor-pointer items-center gap-2 font-sans text-label-md font-semibold uppercase tracking-wider text-primary hover:underline"
              href="/#bestsellers"
            >
              <span aria-hidden="true">←</span>
              Continue browsing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
