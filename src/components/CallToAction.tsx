'use client';

import { openCalendlyPopup } from '@/utils/calendly';

interface CallToActionProps {
  title: string;
  description: string;
  buttonText: string;
}

export function CallToAction({ title, description, buttonText }: CallToActionProps) {
  return (
    <section className="py-20 bg-doqtra-beige">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-medium mb-6 text-primary">
          {title}
        </h2>
        <p className="text-lg text-neutral mb-8 max-w-2xl mx-auto">
          {description}
        </p>
        <button 
          onClick={openCalendlyPopup}
          className="bg-cta text-white px-8 py-4 rounded-full font-normal uppercase tracking-wide hover:bg-cta hover:opacity-90 transition-all duration-300 flex items-center space-x-3 shadow-lg mx-auto inline-flex"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{buttonText}</span>
        </button>
      </div>
    </section>
  );
}
