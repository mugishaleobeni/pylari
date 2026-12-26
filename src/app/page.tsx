import { WordHeroSection } from "@/components/sections/WordHeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProductsHubSection } from "@/components/sections/ProductsHubSection";
import { AboutSection } from "@/components/sections/AboutSection";

export default function HomePage() {
  return (
    <>
      <WordHeroSection />
      <ServicesSection />
      <ProductsHubSection />
      <AboutSection />
    </>
  );
}
