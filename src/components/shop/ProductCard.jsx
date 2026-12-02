"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/shop/WishlistProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product, onQuickView, eagerImage = false }) {
  const { addItem, isHydrated } = useCart();
  const {
    isHydrated: isWishlistHydrated,
    isWishlisted,
    toggleWishlist,
  } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.slug);

  function handleQuickAdd() {
    addItem(product, 1, product.finishes?.[0]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-outline-variant/75 bg-surface-container-lowest p-2.5 shadow-peony-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-peony-md sm:rounded-3xl sm:p-3.5">
      <div>
        <div className="relative mb-2.5 aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-low sm:mb-3.5 sm:rounded-2xl">
          <Link
            aria-label={`View details for ${product.title}`}
            className="relative block size-full"
            href={`/products/${product.slug}`}
          >
            <Image
              alt={product.title}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              fill
              loading={eagerImage ? "eager" : undefined}
              preload={false}
              sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
              src={product.image}
            />
            {product.gallery?.[1] ? (
              <Image
                alt={`${product.title} alternate view`}
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                fill
                preload={false}
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                src={product.gallery[1]}
              />
            ) : null}
          </Link>

          {product.label ? (
            <Badge className="pointer-events-none absolute left-2.5 top-2.5">
              {product.label}
            </Badge>
          ) : null}

          <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
            <IconButton
              aria-label={
                wishlisted
                  ? `Remove ${product.title} from wishlist`
                  : `Save ${product.title} to wishlist`
              }
              disabled={!isWishlistHydrated}
              onClick={() => toggleWishlist(product.slug)}
              size="sm"
              variant={wishlisted ? "active" : "glass"}
            >
              <Icon
                className="size-4"
                name={wishlisted ? "heartFilled" : "heart"}
              />
            </IconButton>

            {onQuickView ? (
              <IconButton
                aria-label={`Quick view ${product.title}`}
                onClick={() => onQuickView(product)}
                size="sm"
                variant="glass"
              >
                <Icon className="size-4" name="eye" />
              </IconButton>
            ) : null}
          </div>
        </div>

        <div className="px-1">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
            {product.categoryLabel}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1 font-display text-sm font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary sm:text-headline-sm">
              {product.title}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 font-sans text-body-sm text-on-surface-variant">
            {product.details}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-col items-stretch gap-2 border-t border-outline-variant/40 px-1 pt-2.5 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-3">
        <div>
          <div className="flex items-baseline gap-1.5">
            <p className="font-sans text-body-md font-bold text-primary">
              {formatPrice(product.price)}
            </p>
            {product.compareAtPrice ? (
              <p className="font-sans text-[11px] text-on-surface-variant line-through">
                {formatPrice(product.compareAtPrice)}
              </p>
            ) : null}
          </div>
          {product.finishes?.length > 1 ? (
            <p className="font-sans text-[11px] text-on-surface-variant">
              {product.finishes.length} finishes
            </p>
          ) : null}
        </div>

        <Button
          disabled={!isHydrated}
          onClick={handleQuickAdd}
          size="sm"
        >
          <Icon className="size-3.5" name={justAdded ? "check" : "bag"} />
          <span>{justAdded ? "Added" : "Add to Bag"}</span>
        </Button>
      </div>
    </article>
  );
}
