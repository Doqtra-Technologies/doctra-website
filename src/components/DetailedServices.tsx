export function DetailedServices() {
  const services = [
    {
      title: "AI Integration & Automation",
      description: "We help you innovate and automate with intelligent AI solutions. Our services include developing and integrating custom chatbots, implementing Retrieval-Augmented Generation (RAG) systems, and building other custom AI to meet your unique challenges.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: [
        "Custom Chatbot Development",
        "RAG System Implementation", 
        "AI-Powered Automation",
        "Machine Learning Solutions",
        "Intelligent Data Processing"
      ]
    },
    {
      title: "Full Stack Web Development",
      description: "Our team provides end-to-end web development to build custom and responsive websites designed specifically for your business needs. We handle everything from the user interface to server-side logic to deliver a complete digital platform.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: [
        "Custom Website Design",
        "Responsive Development",
        "Backend Development",
        "Database Integration",
        "Performance Optimization"
      ]
    },
    {
      title: "Automated Workflows (n8n)",
      description: "We specialize in using tools like n8n to streamline your operations and boost efficiency. By automating repetitive tasks and connecting your apps, we help you save time and focus on what matters most.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: [
        "Process Automation",
        "App Integration",
        "Workflow Optimization",
        "Data Synchronization",
        "Task Automation"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-[500px] object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Service Title Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                      <div className="flex items-center">
                        <div className="flex-1 h-px bg-white/30 border-dashed border-t-2"></div>
                        <svg className="w-5 h-5 text-white ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="max-w-lg">
                    <h3 className="text-3xl font-bold text-gray-900 mb-6">{service.title}</h3>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">{service.description}</p>
                    
                    {/* Features */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Features:</h4>
                      <ul className="space-y-3">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full flex-shrink-0"></div>
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-8">
                      <a 
                        href="#contact"
                        className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-8 py-3 rounded-full font-semibold uppercase tracking-wide hover:from-blue-700 hover:to-teal-600 transition-all duration-300 flex items-center space-x-3 shadow-lg inline-flex"
                      >
                        <span>Get Started</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
