import { ServicesHero } from "@/components/ServicesHero";
import { DetailedServices } from "@/components/DetailedServices";
import { CallToAction } from "@/components/CallToAction";

export default function Services() {
  return (
    <div className="min-h-screen">
      <ServicesHero />
      <DetailedServices />
      <CallToAction 
        title="Ready to Transform Your Digital Presence?"
        description="Let's discuss how Doqtra can help your organization grow with our expert tech solutions."
        buttonText="Book a Free Call"
        buttonHref="#contact"
      />
    </div>
  );
}
