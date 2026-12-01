import {
  BestSellersSection,
  CollectionsSection,
  ContactSection,
  CraftSection,
  HeroSection,
  OrderSection,
  StyleNotesSection,
  TrustBar,
} from "@/components/home/ShopSections";

export const metadata = {
  title: "Artisan-Inspired Jewellery",
  description:
    "Shop expressive, wearable jewellery with artisan-inspired detail, playful colour, and easy styling for every day and celebration.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <CollectionsSection />
      <BestSellersSection />
      <CraftSection />
      <StyleNotesSection />
      <OrderSection />
      <ContactSection />
    </>
  );
}
