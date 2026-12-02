import { Suspense } from "react";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Shop All Jewellery",
  "Browse jewellery sourced from the live DummyJSON catalogue.",
);

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="site-container min-h-[60vh] py-16 font-sans text-body-md text-on-surface-variant">
          Loading collection…
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
