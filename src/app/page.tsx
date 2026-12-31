import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { OurServicesSection } from "@/components/OurServicesSection";
// import { ProjectsSection } from "@/components/ProjectsSection";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ExpertiseSection />
      <OurServicesSection />
      {/* Hidden until the clients confirm we can show their websites. Also restore the import above and the names in data/clients.ts.
      <ProjectsSection limit={4} /> */}
      <LetsTalkSection />
      <Footer />
    </div>
  );
}
