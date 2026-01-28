// Calendly utility functions for opening the popup widget

export const openCalendlyPopup = () => {
  if (typeof window !== 'undefined' && window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/d/cx6n-b2h-kvm',
      // Customization options to match Doqtra theme
      prefill: {},
      pageSettings: {
        backgroundColor: 'F5F1E8', // Doqtra beige background
        hideEventTypeDetails: false,
        hideLandingPageDetails: false,
        primaryColor: 'c2a68c', // Doqtra warm CTA color (matches buttons)
        textColor: '1F2937', // Dark text for readability
        hideGdprBanner: true,
      }
    });
  }
};

// Type declaration for Calendly
declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: {
        url: string;
        prefill?: Record<string, unknown>;
        pageSettings?: {
          backgroundColor?: string;
          hideEventTypeDetails?: boolean;
          hideLandingPageDetails?: boolean;
          primaryColor?: string;
          textColor?: string;
          hideGdprBanner?: boolean;
        };
      }) => void;
      initBadgeWidget: (options: {
        url: string;
        text: string;
        color: string;
        textColor: string;
      }) => void;
    };
  }
}
