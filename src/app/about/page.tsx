import { AboutHero } from "@/components/AboutHero";
import { CompanyValues } from "@/components/CompanyValues";
import { LocationSection } from "@/components/LocationSection";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <CompanyValues />
      <LocationSection />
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
