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
        title="Ready to Transform Your Digital Presence?"
        description="Let's discuss how Doqtra can help your organization grow with our expert tech solutions."
        buttonText="Book a Free Call"
        buttonHref="#contact"
      />
      <LetsTalkSection />
      <Footer />
    </div>
  );
}
