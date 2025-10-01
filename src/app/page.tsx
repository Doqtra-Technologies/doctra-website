import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { OurServicesSection } from "@/components/OurServicesSection";
import { FreeConsultationSection } from "@/components/FreeConsultationSection";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ExpertiseSection />
      <OurServicesSection />
      <FreeConsultationSection />
      <LetsTalkSection />
      <Footer />
    </div>
  );
}
