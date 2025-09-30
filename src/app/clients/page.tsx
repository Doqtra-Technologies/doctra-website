import { ClientsHero } from "@/components/ClientsHero";
import { ClientsGrid } from "@/components/ClientsGrid";
import { CallToAction } from "@/components/CallToAction";
import LetsTalkSection from "@/components/LetsTalkSection";
import { Footer } from "@/components/Footer";

export default function Clients() {
  return (
    <div className="min-h-screen">
      <ClientsHero />
      <ClientsGrid />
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
