// Calendly utility functions for opening the popup widget

export const openCalendlyPopup = () => {
  if (typeof window !== 'undefined' && window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/d/cx6n-b2h-kvm',
      // Customization options to match Doqtra theme
      prefill: {},
      pageSettings: {
        backgroundColor: 'ffffff', // White page background
        hideEventTypeDetails: false,
        hideLandingPageDetails: false,
        primaryColor: '1b46e8', // Doqtra sky blue (matches the site)
        textColor: '0c0f1a', // Dark text for readability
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
