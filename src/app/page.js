import { createPageMetadata } from "@/constants/site";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBar } from "@/components/home/TrustBar";
import { CollectionsSection } from "@/components/home/CollectionsSection";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { OccasionSection } from "@/components/home/OccasionSection";
import { CraftSection } from "@/components/home/CraftSection";
import { StyleNotesSection } from "@/components/home/StyleNotesSection";
import { CustomerLoveSection } from "@/components/home/CustomerLoveSection";
import { OrderSection } from "@/components/home/OrderSection";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = createPageMetadata(
  "Peony & Lavender Jewellery Boutique",
  "Shop feminine, artisan-inspired jewellery—pearl chokers, lightweight chandbali jhumkas, pastel bracelets, and ribbon-wrapped gift sets across Bangladesh.",
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <CollectionsSection />
      <BestSellersSection />
      <OccasionSection />
      <CraftSection />
      <StyleNotesSection />
      <CustomerLoveSection />
      <OrderSection />
      <ContactSection />
    </>
  );
}
