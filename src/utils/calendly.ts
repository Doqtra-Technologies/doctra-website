const BOOKING_URL = 'https://calendly.com/d/cx6n-b2h-kvm';
const ASSETS = 'https://assets.calendly.com/assets/external';

let loading: Promise<void> | undefined;

/**
 * Loads the Calendly widget the first time someone shows interest in booking,
 * so other visitors never download it or receive its cookies.
 */
export function loadCalendly() {
  loading ??= (async () => {
    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = `${ASSETS}/widget.css`;
    const script = document.createElement('script');
    script.src = `${ASSETS}/widget.js`;
    try {
      /* Both must be ready: an unstyled popup lands at the page end and scrolls the visitor there. */
      await Promise.all([styles, script].map((el) => new Promise((resolve, reject) => {
        el.onload = resolve;
        el.onerror = reject;
        document.head.append(el);
      })));
    } catch (error) {
      loading = undefined;
      styles.remove();
      script.remove();
      throw error;
    }
  })();
  return loading;
}

export async function openCalendlyPopup() {
  try {
    await loadCalendly();
    if (!window.Calendly) throw new Error('Calendly is unavailable');
    window.Calendly.initPopupWidget({
      url: BOOKING_URL,
      prefill: {},
      pageSettings: {
        backgroundColor: 'ffffff',
        hideEventTypeDetails: false,
        hideLandingPageDetails: false,
        primaryColor: '1b46e8',
        textColor: '0c0f1a',
        hideGdprBanner: true,
      },
    });
  } catch {
    // Blocked or offline widget: go to the booking page itself.
    window.location.assign(BOOKING_URL);
  }
}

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
