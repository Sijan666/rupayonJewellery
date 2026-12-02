import { WishlistPage } from "@/components/shop/WishlistPage";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Your Wishlist",
  "View the jewellery pieces you have saved to your Rupayon Wishlist.",
  { noIndex: true },
);

export default function WishlistRoute() {
  return <WishlistPage />;
}
