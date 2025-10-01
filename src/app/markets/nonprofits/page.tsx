"use client";

import { Footer } from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import { useState } from "react";

export default function NonprofitsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const solutions = [
    {
      title: "Donor Management Systems",
      description: "Streamline donor relationships with comprehensive CRM solutions that track contributions, engagement, and communication history.",
      features: ["Donor profiles and history", "Automated thank you messages", "Campaign tracking", "Reporting and analytics"]
    },
    {
      title: "Volunteer Coordination",
      description: "Efficiently manage volunteer programs with scheduling, communication, and impact tracking tools.",
      features: ["Volunteer scheduling", "Skill matching", "Event coordination", "Impact measurement"]
    },
    {
      title: "Grant Management",
      description: "Simplify the grant application and reporting process with automated workflows and compliance tracking.",
      features: ["Application tracking", "Deadline management", "Compliance monitoring", "Progress reporting"]
    },
    {
      title: "Community Engagement",
      description: "Build stronger connections with your community through digital platforms and engagement tools.",
      features: ["Event management", "Newsletter automation", "Social media integration", "Feedback collection"]
    }
  ];

  return (
    <div className="min-h-screen bg-doqtra-beige">
      {/* Hero Section */}
      <section className="bg-gradient-to-l from-market-primary to-market-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-medium mb-6">Nonprofits & Charities</h1>
            <p className="text-xl leading-relaxed mb-8">
              Empowering mission-driven organizations with technology solutions that amplify their impact, 
              streamline operations, and help them serve their communities more effectively.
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
              Challenges Facing Nonprofits Today
            </h2>
            <p className="text-lg text-doqtra-slate leading-relaxed">
              Nonprofit organizations face unique challenges in today's digital landscape. From managing donor relationships 
              to coordinating volunteers and tracking impact, the need for efficient technology solutions has never been greater.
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
              We provide comprehensive technology solutions designed specifically for nonprofit organizations, 
              helping them operate more efficiently and maximize their impact.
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
            Ready to Transform Your Nonprofit?
          </h2>
          <p className="text-lg text-doqtra-slate mb-8 max-w-2xl mx-auto">
            Let's discuss how our technology solutions can help your organization achieve its mission more effectively.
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
