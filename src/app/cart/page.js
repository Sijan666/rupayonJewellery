import { ShoppingCartPage } from "@/components/cart/ShoppingCartPage";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata("Your Bag", "View your Rupayon Jewellery shopping bag.", {
  noIndex: true,
});

export default function CartRoute() {
  return <ShoppingCartPage />;
}
