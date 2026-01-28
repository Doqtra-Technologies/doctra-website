'use client';

import React from 'react';
import { openCalendlyPopup } from '@/utils/calendly';

// A simple Calendar Icon SVG component
const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lets-talk-icon"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const LetsTalkSection: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Schedule Your Free Discovery Call',
      description:
        'This is where our partnership begins. Book a complimentary call with us to discuss your vision, goals, and the challenges you&apos;re facing. We want to understand your business inside and out.',
    },
    {
      number: '2',
      title: 'Receive a Custom Strategy & Proposal',
      description:
        'Based on our call, our expert team will develop a tailored strategy and a transparent, detailed proposal. This plan will outline the project scope, deliverables, timeline, and a clear path to success.',
    },
    {
      number: '3',
      title: 'We Build & Deliver Your Solution',
      description:
        'Once you approve the plan, our developers and designers get to work. We build your project with precision, provide regular updates, and deliver a final product that drives growth and achieves your goals.',
    },
  ];

  return (
    <section className="lets-talk-section">
      <h2 className="lets-talk-heading">Let&apos;s Talk</h2>
      <p className="lets-talk-subheading">
        Ready to transform your digital presence? Here&apos;s how we get started.
      </p>
      
      <div className="lets-talk-process-container">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div className="lets-talk-step">
              <div className="lets-talk-step-number">{step.number}</div>
              <h3 className="lets-talk-step-title">{step.title}</h3>
              <p className="lets-talk-step-description">{step.description}</p>
            </div>
            {index < steps.length - 1 && <span className="lets-talk-dots">...</span>}
          </React.Fragment>
        ))}
      </div>
      
      <button 
        onClick={openCalendlyPopup}
        className="lets-talk-button"
        aria-label="Book a free consultation call"
      >
        <CalendarIcon />
        BOOK A FREE CALL NOW
      </button>
    </section>
  );
};

export default LetsTalkSection;
