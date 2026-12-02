import { OrdersHistory } from "@/components/cart/OrdersHistory";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Track Your Orders",
  "Check order references and the latest saved status for your Rupayon Jewellery orders.",
  { noIndex: true },
);

export default function OrdersRoute() {
  return <OrdersHistory />;
}
