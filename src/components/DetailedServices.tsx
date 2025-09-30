import { ServiceCard } from "./ServiceCard";

export function DetailedServices() {
  const services = [
    {
      title: "Innovate with Intelligent AI Solutions",
      description: "We help you innovate and automate with intelligent AI solutions. Our services include developing and integrating custom chatbots, implementing Retrieval-Augmented Generation (RAG) systems, and building other custom AI to meet your unique challenges.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      title: "Custom, Responsive Websites",
      description: "Our team provides end-to-end web development to build custom and responsive websites designed specifically for your business needs. We handle everything from the user interface to server-side logic to deliver a complete digital platform.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      bgColor: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      title: "Streamline Operations with Automation (n8n)",
      description: "We specialize in using tools like n8n to streamline your operations and boost efficiency. By automating repetitive tasks and connecting your apps, we help you save time and focus on what matters most.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                bgColor={service.bgColor}
                iconColor={service.iconColor}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
