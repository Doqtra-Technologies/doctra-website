import { ServicesHero } from "@/components/ServicesHero";
import { DetailedServices } from "@/components/DetailedServices";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";

export default function Services() {
  return (
    <>
      <ServicesHero />
      <DetailedServices />
      <CallToAction 
        title="Tell us what you want to build"
        description="A website, an ERP system, an automation or an AI integration. We'll talk through your goals and suggest a plan."
        buttonText="Book a Free Call"
      />
      <LetsTalkSection />
    </>
  );
}
