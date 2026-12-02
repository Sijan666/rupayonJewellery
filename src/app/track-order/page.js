import { OrdersHistory } from "@/components/cart/OrdersHistory";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Track an Order",
  "Look up order references saved in this browser.",
  { noIndex: true },
);

export default function TrackOrderPage() {
  return <OrdersHistory />;
}
