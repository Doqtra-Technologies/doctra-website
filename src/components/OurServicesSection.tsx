'use client';

import { useState, useEffect, useRef } from 'react';
import ConsultationModal from './ConsultationModal';

export function OurServicesSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Disconnect observer after first trigger for better performance
          observer.disconnect();
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '50px 0px -50px 0px' // Trigger animation slightly before element is fully visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: "Automated Workflows & Operational Efficiency",
      description: "We analyze your processes and implement powerful automation to streamline operations, reduce manual work, and boost overall efficiency.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Web Development & AI Integration",
      description: "From custom full-stack websites to intelligent chatbots and AI solutions, we build the digital tools you need to innovate and grow.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "Small to Mid-Sized Enterprise Solutions",
      description: "Comprehensive technology solutions designed specifically for growing businesses to scale efficiently and competitively.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Headline */}
        <div 
          className={`text-center mb-16 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <a
              key={index}
              href="/services"
              className={`bg-white p-10 border border-gray-200 rounded-2xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-200 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-400 rounded-lg flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 transition-colors duration-300 hover:text-blue-600">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div 
          className={`text-center transition-all duration-700 ease-out ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '450ms' }}
        >
          <button
            onClick={openModal}
            className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide border-none cursor-pointer transition-all duration-300 hover:from-blue-700 hover:to-teal-600 shadow-lg hover:shadow-xl mr-6 transform hover:scale-105"
          >
            Book a Free Call
          </button>
          
          <a
            href="/services"
            className="text-gray-700 hover:text-blue-600 font-bold no-underline transition-all duration-300 inline-flex items-center hover:translate-x-1"
          >
            View All Services
            <svg className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
    </section>
  );
}
