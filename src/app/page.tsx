import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { OurServices } from "@/components/OurServices";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ExpertiseSection />
      <OurServices />
      <LetsTalkSection />
      <Footer />
    </div>
  );
}
