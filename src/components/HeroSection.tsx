'use client';

import { openCalendlyPopup } from '@/utils/calendly';

export function HeroSection() {
  return (
    <section className="relative bg-doqtra-beige py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-96 sm:h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Tagline */}
        <div className="mb-6 sm:mb-8">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-neutral-light px-4">
            AUTOMATION • FULL STACK DEVELOPMENT • CUSTOM AI
          </p>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold text-primary leading-tight mb-6 sm:mb-8 px-4">
          Flawless Automation,
          <br />
          Perfect Results
        </h1>

        {/* Subheading */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral leading-relaxed mb-8 sm:mb-12 max-w-3xl mx-auto px-4">
          Tired of inefficient workflows and outdated systems? Our expert team delivers intelligent automation, custom websites, and AI solutions to help your organization achieve its goals without the hassle.
        </p>

        {/* Primary CTA Button */}
        <div className="mb-12 sm:mb-16 lg:mb-20 px-4">
          <button 
            onClick={openCalendlyPopup}
            className="inline-flex items-center bg-cta text-white px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-medium uppercase tracking-wide rounded-full hover:bg-cta/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border-2 border-cta hover:border-cta/80"
            aria-label="Book a free consultation call"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book a Free Call
          </button>
        </div>

        {/* Service Categories Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 px-4">
          {/* Automate Operations */}
          <div className="text-center">
            <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-cta rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8">
              <svg className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary mb-3 sm:mb-4 uppercase tracking-wide">AUTOMATE OPERATIONS</h3>
            <p className="text-sm sm:text-base text-neutral leading-relaxed">
              Streamline operations & boost efficiency with Automated Workflows (n8n).
            </p>
          </div>

          {/* Build Your Presence */}
          <div className="text-center">
            <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-cta rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8">
              <svg className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary mb-3 sm:mb-4 uppercase tracking-wide">BUILD YOUR PRESENCE</h3>
            <p className="text-sm sm:text-base text-neutral leading-relaxed">
              Create custom, responsive websites built for your business needs using Full Stack Development.
            </p>
          </div>

          {/* Innovate with AI */}
          <div className="text-center sm:col-span-2 lg:col-span-1">
            <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-cta rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8">
              <svg className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary mb-3 sm:mb-4 uppercase tracking-wide">INNOVATE WITH AI</h3>
            <p className="text-sm sm:text-base text-neutral leading-relaxed">
              Innovate & automate with intelligent solutions like Chatbots, RAG, and custom AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}