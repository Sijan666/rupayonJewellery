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
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-outline-variant/75 bg-surface-container-lowest shadow-peony-sm sm:rounded-3xl">
      <div className="relative m-2.5 mb-0 aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-surface-container-low via-surface-container-lowest to-lavender-light/35 sm:m-3.5 sm:mb-0 sm:rounded-2xl">
          <Link
            aria-label={`View details for ${product.title}`}
            className="relative block size-full"
            href={`/products/${product.id}`}
          >
            <Image
              alt={product.title}
              className="object-contain p-2 sm:p-3"
              fill
              loading={eagerImage ? "eager" : undefined}
              preload={false}
              sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, (min-width: 375px) 47vw, 100vw"
              src={product.image}
            />
          </Link>

          {product.label ? (
            <Badge className="pointer-events-none absolute left-2.5 top-2.5">
              {product.label}
            </Badge>
          ) : null}

          <div className="absolute right-2 top-2 flex flex-col gap-2 sm:right-2.5 sm:top-2.5">
            <IconButton
              aria-label={
                wishlisted
                  ? `Remove ${product.title} from wishlist`
                  : `Save ${product.title} to wishlist`
              }
              disabled={!isWishlistHydrated}
              className="transition-none"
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
                className="transition-none"
                onClick={() => onQuickView(product)}
                size="sm"
                variant="glass"
              >
                <Icon className="size-4" name="eye" />
              </IconButton>
            ) : null}
          </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="max-w-[65%] truncate font-sans text-label-sm font-semibold uppercase tracking-[0.1em] text-on-surface-variant">
            {product.categoryLabel}
          </p>
          <p className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface-container-low px-2 py-1 font-sans text-label-sm font-semibold text-on-surface">
            <span aria-hidden="true" className="text-gold">★</span>
            <span>{Number(product.rating || 0).toFixed(1)}</span>
          </p>
        </div>
        <div className="mt-2">
          <Link href={`/products/${product.id}`}>
            <h3 className="line-clamp-2 min-h-10 font-display text-body-md font-semibold leading-snug text-on-surface sm:min-h-14 sm:text-headline-sm">
              {product.title}
            </h3>
          </Link>
        </div>
      </div>

      <div className="mt-auto flex flex-col items-stretch gap-2 border-t border-outline-variant/60 px-3 py-3 max-[374px]:flex-row max-[374px]:items-center max-[374px]:justify-between sm:flex-row sm:gap-3 sm:px-4 sm:py-3.5">
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <p className="font-display text-body-md font-semibold text-primary sm:text-headline-sm">
              {formatPrice(product.price)}
            </p>
            {product.compareAtPrice ? (
              <p className="font-sans text-label-sm text-on-surface-variant line-through">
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
          aria-label={
            product.stock <= 0
              ? `${product.title} is out of stock`
              : justAdded
                ? `${product.title} added to bag`
                : `Add ${product.title} to bag`
          }
          className="w-full transition-none max-[374px]:w-auto sm:w-auto"
          disabled={!isHydrated || product.stock <= 0}
          onClick={handleQuickAdd}
          size="sm"
        >
          <Icon className="size-3.5" name={justAdded ? "check" : "bag"} />
          <span>
            {product.stock <= 0 ? (
              "Out of stock"
            ) : justAdded ? (
              "Added"
            ) : (
              <>
                <span className="max-[374px]:hidden">Add to bag</span>
                <span className="hidden max-[374px]:inline">Add</span>
              </>
            )}
          </span>
        </Button>
      </div>
    </article>
  );
}
