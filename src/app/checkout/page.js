import { CheckoutPreview } from "@/components/cart/CheckoutPreview";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Secure Checkout",
  "Enter delivery and payment details for your Rupayon Jewellery order.",
  { noIndex: true },
);

export default function CheckoutRoute() {
  return <CheckoutPreview />;
}
