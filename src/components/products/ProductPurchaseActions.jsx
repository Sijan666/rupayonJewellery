"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/shop/WishlistProvider";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { siteConfig } from "@/constants/site";
import { formatPrice } from "@/lib/utils";

export function ProductPurchaseActions({ product }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedFinish, setSelectedFinish] = useState(
    product.finishes?.[0] || "Standard",
  );
  const { addItem, giftWrap, setGiftWrap, isHydrated } = useCart();
  const {
    isHydrated: isWishlistHydrated,
    isWishlisted,
    toggleWishlist,
  } = useWishlist();

  const saved = isWishlisted(product.slug);

  function handleAddToBag() {
    addItem(product, quantity, selectedFinish);
  }

  function handleBuyNow() {
    addItem(product, quantity, selectedFinish, { openCart: false });
    router.push("/checkout");
  }

  const whatsappText = encodeURIComponent(
    `Hello Rupayon Jewellery! I'd like to order "${product.title}" (${selectedFinish}, Qty: ${quantity}) - ${formatPrice(product.price * quantity)}.`,
  );
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`;

  return (
    <div className="mt-7 space-y-5">
      {product.finishes?.length ? (
        <div>
          <p className="mb-2.5 font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface">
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
                  className={`rounded-full border border-primary bg-primary px-4 py-2 font-sans text-label-sm font-semibold text-on-primary shadow-xs transition-all duration-300 ease-in-out hover:bg-surface-bright hover:text-primary hover:shadow-peony-sm active:scale-[0.98] ${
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

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface">
            Quantity
          </span>
          <QuantityStepper
            ariaLabel="Product quantity"
            max={Number.isInteger(product.stock) ? product.stock : 10}
            onChange={setQuantity}
            value={quantity}
          />
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-outline-variant bg-surface-container-low/70 px-4 py-2 font-sans text-body-sm text-on-surface transition hover:border-primary/50">
          <input
            checked={giftWrap}
            className="size-4 accent-primary"
            disabled={!isHydrated || product.stock <= 0}
            onChange={(event) => setGiftWrap(event.target.checked)}
            type="checkbox"
          />
          <Icon className="size-4 text-primary" name="gift" />
          <span>Add ribbon gift box</span>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          className="flex-1 sm:flex-none sm:min-w-48"
          disabled={!isHydrated || product.stock <= 0}
          onClick={handleAddToBag}
          size="lg"
        >
          <Icon className="size-5" name="bag" />
          <span>Add to bag</span>
        </Button>

        <Button
          className="flex-1 sm:flex-none"
          disabled={!isHydrated || product.stock <= 0}
          onClick={handleBuyNow}
          size="lg"
        >
          <span>Buy Now</span>
          <Icon className="size-4" name="arrowRight" />
        </Button>

        <IconButton
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          disabled={!isWishlistHydrated}
          onClick={() => toggleWishlist(product.slug)}
          size="lg"
          variant={saved ? "active" : "surface"}
        >
          <Icon className="size-5" name={saved ? "heartFilled" : "heart"} />
        </IconButton>

        {siteConfig.whatsappNumber ? (
          <Button
            as="a"
            href={whatsappUrl}
            rel="noopener noreferrer"
            size="lg"
            target="_blank"
            variant="lavender"
          >
            <Icon className="size-4" name="message" />
            <span>Ask on WhatsApp</span>
          </Button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-outline-variant/60 bg-surface-container-low/70 px-4 py-3 font-sans text-body-sm text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5 font-medium text-on-surface">
          <Icon className="size-4 text-primary" name="truck" />
          Dhaka: ৳{siteConfig.deliveryCharges.insideDhaka} (24–48h) · Nationwide: ৳{siteConfig.deliveryCharges.outsideDhaka}
        </span>
        {Number.isInteger(product.stock) ? (
          <span className={`font-semibold ${product.stock > 0 ? "text-primary" : "text-on-surface-variant"}`}>
            {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
          </span>
        ) : null}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-outline-variant bg-surface/95 px-4 py-3 shadow-drawer backdrop-blur-md sm:hidden">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-on-surface">
            {product.title}
          </p>
          <p className="font-sans text-body-sm font-bold text-primary">
            {formatPrice(product.price * quantity)}
          </p>
        </div>
        <Button
          disabled={!isHydrated || product.stock <= 0}
          onClick={handleAddToBag}
          size="sm"
        >
          <Icon className="size-4" name="bag" />
          <span>Add to bag</span>
        </Button>
      </div>
    </div>
  );
}
