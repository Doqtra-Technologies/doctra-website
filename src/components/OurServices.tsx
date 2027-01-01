import { ServiceIcon } from './ServiceIcon';

export function OurServices() {
  const services = [
    {
      title: "Automated Workflows (n8n)",
      description: "Streamline operations & boost efficiency",
      icon: (
        <ServiceIcon name="workflow" className="w-8 h-8" />
      ),
      bgColor: "bg-mint",
      iconColor: "text-secondary"
    },
    {
      title: "Web Development (Full Stack)",
      description: "Custom, responsive websites built for your business needs",
      icon: (
        <ServiceIcon name="website" className="w-8 h-8" />
      ),
      bgColor: "bg-blush",
      iconColor: "text-accent"
    },
    {
      title: "AI Integration (Chatbots, RAG, custom AI)",
      description: "Innovate & automate with intelligent solutions",
      icon: (
        <ServiceIcon name="assistant" className="w-8 h-8" />
      ),
      bgColor: "bg-mist",
      iconColor: "text-neutral"
    }
  ];

  return (
    <section className="py-20 bg-doqtra-beige">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-medium text-center mb-12 text-primary">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-cream p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 ${service.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                  <div className={service.iconColor}>
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-normal text-primary mb-4">{service.title}</h3>
                <p className="text-neutral leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
