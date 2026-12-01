import { CheckoutPreview } from "@/components/cart/CheckoutPreview";

export const metadata = {
  title: "Checkout Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutRoute() {
  return <CheckoutPreview />;
}
