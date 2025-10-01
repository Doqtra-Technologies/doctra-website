'use client';

import { useState, useCallback, memo } from 'react';
import ConsultationModal from './ConsultationModal';

// Memoized Calendar Icon Component
const CalendarIcon = memo(() => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
));

CalendarIcon.displayName = "CalendarIcon";

// Memoized Arrow Icon Component
const ArrowIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
  </svg>
));

ArrowIcon.displayName = "ArrowIcon";

export const FreeConsultationSection = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <section className="relative bg-doqtra-beige py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 sm:-top-32 sm:-right-32 w-40 h-40 sm:w-64 sm:h-64 bg-secondary/8 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-32 sm:-left-32 w-40 h-40 sm:w-64 sm:h-64 bg-accent/8 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 bg-primary/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight mb-4 sm:mb-6">
            Ready to Transform
            <br />
            Your Business?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral leading-relaxed max-w-2xl mx-auto">
            Get a free consultation with our experts and discover how we can help streamline your operations, build your digital presence, and innovate with AI.
          </p>
        </div>

        {/* CTA Button */}
        <div className="mb-8 sm:mb-12">
          <button
            onClick={openModal}
            className="inline-flex items-center bg-cta text-white px-8 py-4 sm:px-10 sm:py-5 lg:px-12 lg:py-6 text-base sm:text-lg font-medium uppercase tracking-wide rounded-full hover:bg-cta/90 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 border-2 border-cta hover:border-cta/80"
            aria-label="Request your free consultation"
          >
            <CalendarIcon />
            <span className="ml-3">Book a Free Call</span>
          </button>
        </div>

        {/* Benefits List */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cta" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 uppercase tracking-wide">
              Free Analysis
            </h3>
            <p className="text-xs sm:text-sm text-neutral leading-relaxed">
              Comprehensive review of your current processes and systems
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cta" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 uppercase tracking-wide">
              Custom Strategy
            </h3>
            <p className="text-xs sm:text-sm text-neutral leading-relaxed">
              Tailored solutions designed specifically for your organization
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cta" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 uppercase tracking-wide">
              Quick Response
            </h3>
            <p className="text-xs sm:text-sm text-neutral leading-relaxed">
              Get started within 24 hours of your consultation request
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-neutral/20">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">100+</div>
              <div className="text-xs sm:text-sm text-neutral-light uppercase tracking-wide">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">50+</div>
              <div className="text-xs sm:text-sm text-neutral-light uppercase tracking-wide">Clients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">5+</div>
              <div className="text-xs sm:text-sm text-neutral-light uppercase tracking-wide">Years</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">24/7</div>
              <div className="text-xs sm:text-sm text-neutral-light uppercase tracking-wide">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
    </section>
  );
});

FreeConsultationSection.displayName = "FreeConsultationSection";
