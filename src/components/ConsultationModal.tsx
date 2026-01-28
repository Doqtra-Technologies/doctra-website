'use client';

import React, { useState, useEffect } from 'react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  // State management for form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    problem: '',
    interestedServices: [] as string[],
    message: '',
  });

  // Handler for text-based input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  // Handler for checkbox changes to manage the array of services
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prevState => {
      if (checked) {
        return { ...prevState, interestedServices: [...prevState.interestedServices, value] };
      } else {
        return { ...prevState, interestedServices: prevState.interestedServices.filter(service => service !== value) };
      }
    });
  };
  
  // Handler for form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Thank you for your request! We will get back to you shortly.');
    onClose();
  };
  
  // Services offered by Doqtra
  const doqtraServices = [
    "Automated Workflows (n8n)",
    "Web Development (Full Stack)",
    "AI Integration (Chatbots, RAG)",
    "Custom AI Solutions",
    "General Tech Consulting"
  ];

  // Close modal on escape key and manage body scroll
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.classList.add('modal-open');
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.classList.remove('modal-open');
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="consultation-modal-overlay">
      {/* Backdrop */}
      <div 
        className="consultation-modal-backdrop"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="consultation-modal-content">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="consultation-modal-close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Form Content */}
        <div className="consultation-modal-header">
          <h2 className="consultation-modal-title">
            Request Your Free Consultation
          </h2>
          <p className="consultation-modal-subtitle">
            Let&apos;s discuss how we can transform your business with intelligent automation and cutting-edge technology
          </p>

          <form onSubmit={handleSubmit} className="consultation-form">
            {/* Name and Email Row */}
            <div className="consultation-form-row">
              <div className="consultation-form-group">
                <label htmlFor="name" className="consultation-form-label">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="consultation-form-input"
                  required
                />
              </div>
              <div className="consultation-form-group">
                <label htmlFor="email" className="consultation-form-label">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="consultation-form-input"
                  required
                />
              </div>
            </div>

            {/* Phone and Problem Row */}
            <div className="consultation-form-row">
              <div className="consultation-form-group">
                <label htmlFor="phone" className="consultation-form-label">
                  Your Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(123) 456-7890"
                  className="consultation-form-input"
                />
              </div>
              <div className="consultation-form-group">
                <label htmlFor="problem" className="consultation-form-label">
                  Select Your Problem *
                </label>
                <select
                  id="problem"
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  className="consultation-form-select"
                  required
                >
                  <option value="" disabled>Select one...</option>
                  <option value="streamline-ops">Streamlining Operations</option>
                  <option value="new-website">Building a New Website</option>
                  <option value="ai-integration">AI & Chatbot Integration</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* Services Checkboxes */}
            <div className="consultation-form-group">
              <label className="consultation-form-label">
                Pick Interested Service(s):
              </label>
              <div className="consultation-checkbox-container">
                {doqtraServices.map(service => (
                  <label key={service} className="consultation-checkbox-label">
                    <input
                      type="checkbox"
                      value={service}
                      onChange={handleCheckboxChange}
                      checked={formData.interestedServices.includes(service)}
                      className="consultation-checkbox-input"
                    />
                    <span className="consultation-checkbox-text">{service}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="consultation-form-group">
              <label htmlFor="message" className="consultation-form-label">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project or requirements..."
                rows={4}
                className="consultation-form-textarea"
              />
            </div>

            {/* Submit Button */}
            <div className="consultation-submit-container">
              <button
                type="submit"
                className="consultation-submit-button"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Request Free Consultation
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConsultationModal;
