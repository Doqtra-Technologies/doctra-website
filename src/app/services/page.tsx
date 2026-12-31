import { ServicesHero } from "@/components/ServicesHero";
import { DetailedServices } from "@/components/DetailedServices";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function Services() {
  return (
    <div className="min-h-screen">
      <ServicesHero />
      <DetailedServices />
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
