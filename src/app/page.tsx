import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { OurServicesSection } from "@/components/OurServicesSection";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ExpertiseSection />
      <OurServicesSection />
      <LetsTalkSection />
      <Footer />
    </div>
  );
}
