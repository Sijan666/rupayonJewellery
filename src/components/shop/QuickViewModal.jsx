"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/shop/WishlistProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { formatPrice } from "@/lib/utils";
import { useModalAccessibility } from "@/lib/useModalAccessibility";

const luxuryEase = [0.16, 1, 0.3, 1];

export function QuickViewModal({ product, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const { addItem, isHydrated } = useCart();
  const {
    isHydrated: isWishlistHydrated,
    isWishlisted,
    toggleWishlist,
  } = useWishlist();

  const modalRef = useModalAccessibility({
    enabled: Boolean(product),
    onClose,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuantity(1);
    setActiveImageIndex(0);
    setJustAdded(false);
  }, [product?.id]);

  const gallery =
    Array.isArray(product?.images) && product.images.length > 0
      ? product.images
      : product?.image
        ? [product.image]
        : [];

  const activeImage = gallery[activeImageIndex] || product?.image;
  const saved = product ? isWishlisted(product.slug) : false;
  const outOfStock = (product?.stock ?? 0) <= 0;
  const maxStock =
    Number.isInteger(product?.stock) && product.stock > 0 ? product.stock : 10;

  function handleAddToBag() {
    if (!product || outOfStock) return;
    addItem(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 750);
  }

  return (
    <AnimatePresence>
      {product ? (
        <div
          aria-labelledby="quick-view-title"
          aria-modal="true"
          className="fixed inset-0 z-65 flex items-center justify-center p-2.5 sm:p-6"
          ref={modalRef}
          role="dialog"
          tabIndex={-1}
        >
          <motion.div
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="fixed inset-0 bg-on-surface/50 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={onClose}
            transition={{ duration: 0.25 }}
          />

          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative z-10 grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-outline-variant/80 bg-surface shadow-drawer sm:rounded-3xl md:grid-cols-2 md:overflow-hidden"
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: luxuryEase }}
          >
            <IconButton
              aria-label="Close quick view"
              className="absolute right-2.5 top-2.5 z-20 sm:right-3.5 sm:top-3.5"
              onClick={onClose}
              size="sm"
              variant="surface"
            >
              <Icon className="size-4" name="close" />
            </IconButton>

            <div className="flex flex-col justify-between bg-linear-to-br from-surface-container-low via-surface-container-lowest to-lavender-light/40 p-4 sm:p-6">
              <div className="relative flex min-h-44 flex-1 items-center justify-center sm:min-h-72">
                {activeImage ? (
                  <div className="relative aspect-square w-full max-w-44 sm:max-w-65">
                    <Image
                      alt={product.title}
                      className="object-contain transition-all duration-300"
                      fill
                      sizes="(min-width: 768px) 320px, 200px"
                      src={activeImage}
                    />
                  </div>
                ) : null}

                {product.label ? (
                  <Badge className="absolute left-0 top-0">{product.label}</Badge>
                ) : null}
              </div>

              {gallery.length > 1 ? (
                <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:mt-4 sm:gap-2">
                  {gallery.slice(0, 4).map((imgSrc, idx) => (
                    <button
                      aria-label={`View image ${idx + 1}`}
                      className={`relative size-10 overflow-hidden rounded-lg border bg-surface-bright p-1 transition sm:size-12 sm:rounded-xl ${
                        activeImageIndex === idx
                          ? "border-primary ring-2 ring-primary/25"
                          : "border-outline-variant/60 opacity-75 hover:opacity-100"
                      }`}
                      key={`${imgSrc}-${idx}`}
                      onClick={() => setActiveImageIndex(idx)}
                      type="button"
                    >
                      <Image
                        alt={`${product.title} view ${idx + 1}`}
                        className="object-contain"
                        fill
                        sizes="48px"
                        src={imgSrc}
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col justify-between p-4 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.14em] text-primary sm:tracking-[0.18em]">
                    {product.categoryLabel}
                    {product.occasion ? ` · ${product.occasion}` : ""}
                  </p>
                </div>

                <h2
                  className="mt-1.5 pr-7 font-display text-headline-sm font-semibold leading-snug text-on-surface sm:pr-8 sm:text-headline-md"
                  id="quick-view-title"
                >
                  {product.title}
                </h2>

                <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-3 sm:gap-3">
                  <div className="flex items-baseline gap-2">
                    <p className="font-display text-title-lg font-semibold text-primary sm:text-headline-sm">
                      {formatPrice(product.price)}
                    </p>
                    {product.compareAtPrice ? (
                      <p className="font-sans text-body-sm text-on-surface-variant line-through">
                        {formatPrice(product.compareAtPrice)}
                      </p>
                    ) : null}
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-2.5 py-0.5 font-sans text-label-sm font-semibold text-on-surface">
                    <span aria-hidden="true" className="text-gold">★</span>
                    <span>{Number(product.rating || 0).toFixed(1)}</span>
                  </span>
                </div>

                <p className="mt-3 line-clamp-3 font-sans text-body-sm leading-relaxed text-on-surface-variant sm:mt-4">
                  {product.description}
                </p>

                <div className="mt-3 flex items-center gap-2 font-sans text-label-sm sm:mt-4">
                  <span
                    className={`size-2 shrink-0 rounded-full ${
                      outOfStock ? "bg-error" : "bg-primary"
                    }`}
                  />
                  <span className="font-medium text-on-surface-variant">
                    {outOfStock
                      ? "Out of stock"
                      : `In stock (${product.stock} available)`}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-outline-variant/50 pt-4 sm:mt-6 sm:pt-5">
                <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
                  <QuantityStepper
                    decreaseLabel="Decrease quantity"
                    increaseLabel="Increase quantity"
                    max={maxStock}
                    min={1}
                    onChange={setQuantity}
                    size="sm"
                    value={quantity}
                  />

                  <IconButton
                    aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                    className="sm:order-3"
                    disabled={!isWishlistHydrated}
                    onClick={() => toggleWishlist(product.slug)}
                    size="md"
                    variant={saved ? "active" : "surface"}
                  >
                    <Icon
                      className="size-4"
                      name={saved ? "heartFilled" : "heart"}
                    />
                  </IconButton>

                  <Button
                    className="w-full sm:order-2 sm:w-auto sm:flex-1"
                    disabled={!isHydrated || outOfStock}
                    onClick={handleAddToBag}
                  >
                    <Icon className="size-4" name={justAdded ? "check" : "bag"} />
                    <span>
                      {outOfStock
                        ? "Out of stock"
                        : justAdded
                          ? "Added to bag"
                          : "Add to bag"}
                    </span>
                  </Button>
                </div>

                <Link
                  className="inline-flex w-full items-center justify-center gap-1.5 pt-1 font-sans text-label-sm font-semibold uppercase tracking-wider text-primary hover:underline"
                  href={`/products/${product.id}`}
                  onClick={onClose}
                >
                  <span>View full product details</span>
                  <Icon className="size-3.5" name="arrowRight" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}