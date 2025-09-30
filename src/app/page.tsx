import { HeroSection } from "@/components/HeroSection";
import { OurServices } from "@/components/OurServices";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <OurServices />
      <Footer />
    </div>
  );
}
