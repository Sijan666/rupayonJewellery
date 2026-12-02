"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/shop/WishlistProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { formatPrice } from "@/lib/utils";
import { useModalAccessibility } from "@/lib/useModalAccessibility";

export function QuickViewModal({ product, onClose }) {
  const [selectedFinish, setSelectedFinish] = useState(
    product?.finishes?.[0] || "Standard",
  );
  const [quantity, setQuantity] = useState(1);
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

  if (!product) {
    return null;
  }

  const saved = isWishlisted(product.slug);

  function handleAddToBag() {
    addItem(product, quantity, selectedFinish);
    onClose();
  }

  return (
    <div
      aria-labelledby="quick-view-title"
      aria-modal="true"
      className="fixed inset-0 z-[65] flex items-center justify-center p-4"
      role="dialog"
      ref={modalRef}
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-on-surface/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-outline-variant bg-surface shadow-drawer md:grid-cols-2">
        <IconButton
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-20"
          onClick={onClose}
          size="sm"
          variant="surface"
        >
          <Icon className="size-4" name="close" />
        </IconButton>

        <div className="relative aspect-square bg-surface-container-low md:aspect-auto md:min-h-[380px]">
          <Image
            alt={product.title}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 380px, 100vw"
            src={product.image}
          />
          {product.label ? (
            <Badge className="absolute left-3 top-3">{product.label}</Badge>
          ) : null}
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {product.categoryLabel} · {product.occasion}
            </p>
            <h2
              className="mt-1 font-display text-headline-md font-semibold text-on-surface"
              id="quick-view-title"
            >
              {product.title}
            </h2>
            <p className="mt-2 font-display text-headline-sm font-semibold text-primary">
              {formatPrice(product.price)}
            </p>
            <p className="mt-3 font-sans text-body-sm leading-relaxed text-on-surface-variant">
              {product.description}
            </p>

            {product.finishes?.length ? (
              <div className="mt-5">
                <p className="mb-2 font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface">
                  Finish:{" "}
                  <span className="font-normal text-on-surface-variant">
                    {selectedFinish}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.finishes.map((finish) => {
                    const active = finish === selectedFinish;
                    return (
                      <button
                        className={`rounded-full border border-primary bg-primary px-3.5 py-1.5 font-sans text-label-sm font-medium text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
                          active ? "ring-2 ring-primary/40 ring-offset-2" : "opacity-90 hover:opacity-100"
                        }`}
                        key={finish}
                        onClick={() => setSelectedFinish(finish)}
                        type="button"
                      >
                        {finish}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="mt-5 flex items-center gap-3">
              <span className="font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface">
                Qty
              </span>
              <QuantityStepper
                max={Number.isInteger(product.stock) ? product.stock : 10}
                onChange={setQuantity}
                size="sm"
                value={quantity}
              />
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-outline-variant/40 pt-4">
            <div className="flex gap-2">
              <Button
                className="flex-1"
                disabled={!isHydrated || product.stock <= 0}
                onClick={handleAddToBag}
              >
                <Icon className="size-4" name="bag" />
                <span>{product.stock <= 0 ? "Out of stock" : "Add to bag"}</span>
              </Button>
              <IconButton
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                disabled={!isWishlistHydrated}
                onClick={() => toggleWishlist(product.slug)}
                size="lg"
                variant={saved ? "active" : "surface"}
              >
                <Icon
                  className="size-5"
                  name={saved ? "heartFilled" : "heart"}
                />
              </IconButton>
            </div>
            <Link
              className="inline-flex w-full items-center justify-center gap-1 font-sans text-label-sm font-semibold uppercase tracking-wider text-primary hover:underline"
              href={`/products/${product.id}`}
              onClick={onClose}
            >
              <span>View full product page</span>
              <Icon className="size-3.5" name="arrowRight" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
