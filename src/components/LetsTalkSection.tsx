import React from 'react';

// For type safety with inline styles
const styles: { [key: string]: React.CSSProperties } = {
  section: {
    backgroundColor: '#ffffff',
    padding: '80px 20px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    color: '#333',
  },
  heading: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '16px',
  },
  subheading: {
    fontSize: '18px',
    color: '#6c757d',
    marginBottom: '80px',
  },
  processContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '40px',
    marginBottom: '80px',
  },
  step: {
    maxWidth: '280px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  stepNumber: {
    fontSize: '64px',
    fontWeight: 'bold',
    color: '#3b82f6', // A shade of blue
    lineHeight: 1,
  },
  stepTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    marginTop: '24px',
    marginBottom: '12px',
  },
  stepDescription: {
    fontSize: '16px',
    color: '#6c757d',
    lineHeight: 1.6,
  },
  dots: {
    fontSize: '24px',
    color: '#d1d5db',
    letterSpacing: '8px',
    alignSelf: 'flex-start',
    marginTop: '25px',
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px 36px',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#ffffff',
    background: 'linear-gradient(90deg, #3b82f6, #2dd4bf)',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    textTransform: 'uppercase',
  },
  icon: {
    marginRight: '12px',
  },
};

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
    style={styles.icon}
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
      title: 'Book a time to call',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit suspendisse varius enim in eros.',
    },
    {
      number: '2',
      title: 'We create a plan',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit suspendisse varius enim in eros.',
    },
    {
      number: '3',
      title: 'You get results',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit suspendisse varius enim in eros.',
    },
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Let's Talk</h2>
      <p style={styles.subheading}>
        Start solving organization's strategy, marketing & operation issues
      </p>
      
      <div style={styles.processContainer}>
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div style={styles.step}>
              <div style={styles.stepNumber}>{step.number}</div>
              <h3 style={styles.stepTitle}>{step.title}</h3>
              <p style={styles.stepDescription}>{step.description}</p>
            </div>
            {index < steps.length - 1 && <span style={styles.dots}>...</span>}
          </React.Fragment>
        ))}
      </div>
      
      <button style={styles.button}>
        <CalendarIcon />
        BOOK A FREE CALL NOW
      </button>
    </section>
  );
};

export default LetsTalkSection;
