import { createPageMetadata } from "@/constants/site";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBar } from "@/components/home/TrustBar";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { CategorySection } from "@/components/home/CategorySection";
import { SignatureSpotlight } from "@/components/home/SignatureSpotlight";
import { CustomerReviews } from "@/components/home/CustomerReviews";

export const metadata = createPageMetadata(
  "Rupayon Jewellery",
  "Shop lightweight earrings and jewellery from our live DummyJSON catalogue.",
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <TrustBar />
      <BestSellersSection />
      <SignatureSpotlight />
      <CustomerReviews />
    </>
  );
}
