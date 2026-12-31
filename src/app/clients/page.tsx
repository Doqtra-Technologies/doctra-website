import { ClientsHero } from "@/components/ClientsHero";
import { ClientsGrid } from "@/components/ClientsGrid";
// import { ProjectsSection } from "@/components/ProjectsSection";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function Clients() {
  return (
    <div className="min-h-screen">
      <ClientsHero />
      <ClientsGrid />
      {/* Hidden until the clients confirm we can show their websites. Also restore the import above and the names in data/clients.ts.
      <ProjectsSection /> */}
      <CallToAction 
        title="Tell us what you want to build"
        description="A website, an ERP system, an automation or an AI integration. We'll talk through your goals and suggest a plan."
        buttonText="Book a Free Call"
      />
      <LetsTalkSection />
      <Footer />
    </div>
  );
}
