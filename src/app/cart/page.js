import { ShoppingCartPage } from "@/components/cart/ShoppingCartPage";

export const metadata = {
  title: "Your Bag",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartRoute() {
  return <ShoppingCartPage />;
}
