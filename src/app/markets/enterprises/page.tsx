"use client";

import { Footer } from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import { useState } from "react";

export default function EnterprisesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const solutions = [
    {
      title: "Business Process Automation",
      description: "Streamline operations and reduce manual work with intelligent automation solutions tailored to your business needs.",
      features: ["Workflow automation", "Document processing", "Data integration", "Task management"]
    },
    {
      title: "Custom Web Applications",
      description: "Build scalable web applications that grow with your business and provide competitive advantages.",
      features: ["Custom development", "Scalable architecture", "User management", "Performance optimization"]
    },
    {
      title: "Data Analytics & Reporting",
      description: "Transform your data into actionable insights with powerful analytics and reporting tools.",
      features: ["Real-time dashboards", "Custom reports", "Data visualization", "Business intelligence"]
    },
    {
      title: "Integration Solutions",
      description: "Connect your existing systems and tools to create a unified, efficient technology ecosystem.",
      features: ["API development", "System integration", "Data synchronization", "Legacy system modernization"]
    }
  ];

  return (
    <div className="min-h-screen bg-doqtra-beige">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-market-primary to-market-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-medium mb-6">Small to Mid-Sized Enterprises</h1>
            <p className="text-xl leading-relaxed mb-8">
              Helping growing businesses scale efficiently with custom technology solutions, process automation, 
              and digital transformation strategies that drive growth and competitive advantage.
            </p>
            <button 
              onClick={openModal}
              className="bg-cta text-white px-8 py-4 rounded-full font-normal uppercase tracking-wide hover:bg-cta hover:opacity-90 transition-all duration-300 shadow-lg"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-medium text-doqtra-brown mb-6">
              Growth Challenges for SMEs
            </h2>
            <p className="text-lg text-doqtra-slate leading-relaxed">
              Small to mid-sized enterprises face unique challenges as they scale. From managing increasing complexity 
              to maintaining efficiency, the right technology solutions can make the difference between growth and stagnation.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-doqtra-brown mb-6">Our Solutions</h2>
            <p className="text-lg text-doqtra-slate max-w-3xl mx-auto">
              We provide comprehensive technology solutions designed to help SMEs scale efficiently, 
              improve operations, and gain competitive advantages in their markets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-normal text-doqtra-brown mb-4">{solution.title}</h3>
                <p className="text-doqtra-slate mb-6 leading-relaxed">{solution.description}</p>
                
                <div className="space-y-3">
                  <h4 className="font-normal text-doqtra-brown">Key Features:</h4>
                  <ul className="space-y-2">
                    {solution.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-2">
                        <svg className="w-4 h-4 text-doqtra-teal mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-doqtra-slate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-medium text-doqtra-brown mb-6">
            Ready to Scale Your Business?
          </h2>
          <p className="text-lg text-doqtra-slate mb-8 max-w-2xl mx-auto">
            Let's discuss how our technology solutions can help your enterprise grow efficiently and competitively.
          </p>
          <button 
            onClick={openModal}
            className="bg-cta text-white px-8 py-4 rounded-full font-normal uppercase tracking-wide hover:bg-cta hover:opacity-90 transition-all duration-300 shadow-lg"
          >
            Get Started Today
          </button>
        </div>
      </section>

      <Footer />
      
      {/* Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
