import { ServiceIcon } from './ServiceIcon';

export function ServicesSection() {
  const services = [
    {
      icon: (
        <ServiceIcon name="assistant" className="w-6 h-6 text-secondary" />
      ),
      title: "AI Integration",
      description: "Innovate and automate your business with our intelligent solutions, including chatbots and custom AI.",
      bgColor: "bg-mint"
    },
    {
      icon: (
        <ServiceIcon name="website" className="w-6 h-6 text-accent" />
      ),
      title: "Web Development",
      description: "We build custom, responsive full-stack websites tailored to your specific business needs.",
      bgColor: "bg-blush"
    },
    {
      icon: (
        <ServiceIcon name="workflow" className="w-6 h-6 text-neutral" />
      ),
      title: "Automated Workflows",
      description: "Streamline your operations and significantly boost efficiency using powerful automation tools like n8n.",
      bgColor: "bg-mist"
    }
  ];

  return (
    <section className="py-20 bg-doqtra-beige">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-medium text-center mb-12 text-primary">
          Our Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-cream p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 ${service.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-normal text-primary mb-4">{service.title}</h3>
              <p className="text-neutral leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
