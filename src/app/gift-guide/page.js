import { GiftGuideSection } from "@/components/shop/GiftGuideSection";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Gift Guide",
  "Curated jewellery gift ideas by budget, complete with ribbon gift boxes and handwritten notes across Bangladesh.",
);

export default function GiftGuidePage() {
  return <GiftGuideSection />;
}
