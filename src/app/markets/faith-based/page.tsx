"use client";

import { Footer } from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import { useState } from "react";

export default function FaithBasedPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const solutions = [
    {
      title: "Member Management Systems",
      description: "Comprehensive member databases that track attendance, involvement, and spiritual journey progress.",
      features: ["Member profiles and history", "Attendance tracking", "Small group management", "Spiritual milestone tracking"]
    },
    {
      title: "Event Planning & Coordination",
      description: "Streamline church events, conferences, and community gatherings with integrated planning tools.",
      features: ["Event registration", "Volunteer coordination", "Resource management", "Communication tools"]
    },
    {
      title: "Online Giving Platforms",
      description: "Secure and user-friendly giving solutions that make it easy for members to support your mission.",
      features: ["Recurring donations", "Campaign tracking", "Tax receipt generation", "Mobile giving options"]
    },
    {
      title: "Community Communication",
      description: "Foster stronger connections within your congregation through integrated communication platforms.",
      features: ["Newsletter automation", "Prayer request sharing", "Announcement systems", "Social media integration"]
    }
  ];

  return (
    <div className="min-h-screen bg-doqtra-beige">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-market-primary to-market-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-medium mb-6">Faith-Based Organizations</h1>
            <p className="text-xl leading-relaxed mb-8">
              Supporting religious communities with digital tools that enhance worship, strengthen community bonds, 
              and expand outreach efforts to serve more people effectively.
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
              Modern Challenges for Faith Communities
            </h2>
            <p className="text-lg text-doqtra-slate leading-relaxed">
              Faith-based organizations are adapting to new ways of connecting with their communities while maintaining 
              the personal touch that makes them special. Technology can enhance rather than replace the human connection.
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
              We provide technology solutions that respect the unique needs of faith communities while helping them 
              grow, connect, and serve their members more effectively.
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
            Ready to Strengthen Your Faith Community?
          </h2>
          <p className="text-lg text-doqtra-slate mb-8 max-w-2xl mx-auto">
            Let's discuss how our technology solutions can help your organization serve your community more effectively.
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
