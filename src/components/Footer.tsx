'use client';

import React, { useEffect } from 'react';

// Helper Components for Social Media Icons
const InstagramIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const XIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LinkedInIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export function Footer() {
  useEffect(() => {
    // Inject responsive styles for better mobile experience
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 768px) {
        .footer-grid {
          grid-template-columns: 1fr !important;
          gap: 2rem !important;
        }
        .footer-bottom {
          flex-direction: column !important;
          gap: 1rem !important;
          text-align: center !important;
        }
        .footer-logo-section {
          text-align: center !important;
        }
        .footer-social-container {
          justify-content: center !important;
          margin-top: 1.5rem !important;
        }
        .footer-column {
          text-align: center !important;
          margin-bottom: 2rem !important;
        }
        .footer-link-list {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          gap: 0.75rem !important;
        }
      }
      @media (max-width: 480px) {
        .footer-container {
          padding: 2rem 1rem !important;
        }
        .footer-main-section {
          gap: 1.5rem !important;
        }
        .footer-social-link {
          width: 36px !important;
          height: 36px !important;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const styles: { [key: string]: React.CSSProperties } = {
    footer: {
      backgroundColor: '#ffffff',
      color: '#000000',
      padding: '3rem 1rem 2rem',
      marginTop: 'auto',
      position: 'relative',
    },
    topDivider: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '2px',
      background: 'linear-gradient(90deg, transparent 0%, #e5e7eb 20%, #d1d5db 50%, #e5e7eb 80%, transparent 100%)',
      border: 'none',
      margin: 0,
    },
    decorativeLine: {
      position: 'absolute',
      top: '1px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '60px',
      height: '1px',
      background: '#a6a2a2ff',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1rem',
    },
    topSection: {
      marginBottom: '2rem',
    },
    logoSection: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      marginBottom: '2rem',
    },
    logo: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#000000',
      marginBottom: '0.5rem',
      letterSpacing: '0.1em',
    },
    tagline: {
      fontSize: '1rem',
      color: '#666666',
      textAlign: 'center',
      maxWidth: '400px',
    },
    separator: {
      border: 'none',
      height: '1px',
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      margin: '2rem 0',
    },
    mainSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '2rem',
      marginBottom: '2rem',
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
    },
    columnTitle: {
      fontSize: '1.125rem',
      fontWeight: '200',
      color: '#000000',
      marginBottom: '1rem',
    },
    columnTitleLarge: {
      fontSize: '1.5rem',
      fontWeight: '200',
      color: '#000000',
      marginBottom: '1rem',
    },
    columnText: {
      fontSize: '0.875rem',
      color: '#666666',
      lineHeight: '1.6',
    },
    linkList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    linkItem: {
      marginBottom: '0.5rem',
    },
    link: {
      color: '#666666',
      textDecoration: 'none',
      fontSize: '0.875rem',
      transition: 'color 0.3s ease',
    },
    socialContainer: {
      display: 'flex',
      gap: '1rem',
      marginTop: '1rem',
    },
    socialLink: {
      color: '#000000',
      transition: 'color 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      border: '1px solid rgba(0, 0, 0, 0.1)',
    },
    bottomSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '0.875rem',
      color: '#666666',
    },
    legalLinks: {
      display: 'flex',
      gap: '2rem',
    },
    legalLink: {
      color: '#666666',
      textDecoration: 'none',
      transition: 'color 0.3s ease',
    },
  };

  return (
    <footer style={styles.footer}>
      {/* Top Divider */}
      <div style={styles.topDivider}></div>
      <div style={styles.decorativeLine}></div>
      
      <div style={styles.container} className="footer-container">
        {/* Top Section */}
        <div style={styles.topSection}>
          <div style={styles.logoSection} className="footer-logo-section">
            <div style={styles.logo}>DOQTRA</div>
            <p style={styles.tagline}>
              Transforming Your Digital Presence with Expert Tech Solutions.
            </p>
          </div>
          <hr style={styles.separator} />
        </div>

        {/* Main Columns Section */}
        <div style={styles.mainSection} className="footer-grid footer-main-section">
          {/* Column 1: Let's Talk */}
          <div style={styles.column} className="footer-column">
            <h2 style={styles.columnTitleLarge}>Let&apos;s Talk</h2>
            <p style={styles.columnText}>
              Book a free strategy call to start solving your organization&apos;s strategy, marketing & operation issues.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div style={styles.column} className="footer-column">
            <h3 style={styles.columnTitle}>Navigation</h3>
            <ul style={styles.linkList} className="footer-link-list">
              <li style={styles.linkItem}>
                <a href="/about" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  About
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/markets" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Markets
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/clients" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Clients
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/services" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Services
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/contact" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Markets */}
          <div style={styles.column} className="footer-column">
            <h3 style={styles.columnTitle}>Markets</h3>
            <ul style={styles.linkList} className="footer-link-list">
              <li style={styles.linkItem}>
                <a href="/markets/nonprofits" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Nonprofits & Charities
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/markets/faith-based" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Faith-Based Organizations
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/markets/enterprises" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Small to Mid-Sized Enterprises
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Services */}
          <div style={styles.column} className="footer-column">
            <h3 style={styles.columnTitle}>Services</h3>
            <ul style={styles.linkList} className="footer-link-list">
              <li style={styles.linkItem}>
                <a href="/services#automated-workflows" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Automated Workflows
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/services#web-development" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Web Development
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/services#ai-integration" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  AI Integration
                </a>
              </li>
              <li style={styles.linkItem}>
                <a href="/services" style={styles.link} onMouseEnter={(e) => e.currentTarget.style.color = '#000000'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  All Services
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Social Media */}
          <div style={styles.column} className="footer-column">
            <h3 style={styles.columnTitle}>Follow Us</h3>
            <div style={styles.socialContainer} className="footer-social-container">
              <a 
                href="https://instagram.com/doqtra" 
                style={styles.socialLink}
                className="footer-social-link"
                onMouseEnter={(e) => e.currentTarget.style.color = '#E4405F'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
                aria-label="Follow us on Instagram"
              >
                <InstagramIcon />
              </a>
              <a 
                href="https://x.com/doqtra" 
                style={styles.socialLink}
                className="footer-social-link"
                onMouseEnter={(e) => e.currentTarget.style.color = '#000000'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
                aria-label="Follow us on X"
              >
                <XIcon />
              </a>
              <a 
                href="https://linkedin.com/company/doqtra" 
                style={styles.socialLink}
                className="footer-social-link"
                onMouseEnter={(e) => e.currentTarget.style.color = '#3b82f6'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
                aria-label="Follow us on LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <hr style={styles.separator} />
        <div style={styles.bottomSection} className="footer-bottom">
          <div>© {new Date().getFullYear()} Doqtra. All rights reserved.</div>
          <div style={styles.legalLinks}>
            <a 
              href="/terms" 
              style={styles.legalLink}
              onMouseEnter={(e) => e.currentTarget.style.color = '#000000'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}
            >
              Terms of Service
            </a>
            <a 
              href="/privacy" 
              style={styles.legalLink}
              onMouseEnter={(e) => e.currentTarget.style.color = '#000000'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}