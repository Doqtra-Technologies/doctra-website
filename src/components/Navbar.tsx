"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Calendar Icon Component
const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

export function CustomNavbar() {
  const [isMarketsOpen, setIsMarketsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="w-full bg-doqtra-beige sticky top-0 z-50 shadow-sm border-b border-neutral/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center group">
            <div className="flex items-center">
              {!logoError ? (
                <div className="relative">
                  <img 
                    src="/DOQTRA-bgremove.svg" 
                    className="mr-4 h-16 w-auto object-contain transition-all duration-300 group-hover:scale-105" 
                    alt="Doqtra Logo" 
                    onError={() => setLogoError(true)}
                    style={{ 
                      maxHeight: '64px', 
                      minHeight: '48px',
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                    }}
                  />
                  {/* Subtle glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></div>
                </div>
              ) : (
                <div className="mr-4 h-16 w-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
                  <div className="w-9 h-9 bg-white rounded-lg transform rotate-45 shadow-inner"></div>
                </div>
              )}
              <div className="flex flex-col">
                <span className="text-2xl font-normal text-primary uppercase leading-tight tracking-wide group-hover:text-secondary transition-colors duration-300">
                  DOQTRA
                </span>
                <span className="text-xs text-neutral-light font-medium tracking-wider -mt-1">
                  DIGITAL SOLUTIONS
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center space-x-12">
            <Link 
              href="/about" 
              className={`text-sm font-medium uppercase tracking-wide transition-colors ${
                pathname === "/about" 
                  ? "text-primary" 
                  : "text-primary hover:text-secondary"
              }`}
            >
              About
            </Link>
            
            <Link 
              href="/clients" 
              className={`text-sm font-medium uppercase tracking-wide transition-colors ${
                pathname === "/clients" 
                  ? "text-primary" 
                  : "text-primary hover:text-secondary"
              }`}
            >
              Clients
            </Link>
            
            <Link 
              href="/services" 
              className={`text-sm font-medium uppercase tracking-wide transition-colors ${
                pathname === "/services" 
                  ? "text-primary" 
                  : "text-primary hover:text-secondary"
              }`}
            >
              Services
            </Link>
            
            {/* Markets Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsMarketsOpen(!isMarketsOpen)}
                className={`text-sm font-medium uppercase tracking-wide transition-colors flex items-center ${
                  pathname.startsWith("/markets") 
                    ? "text-primary" 
                    : "text-primary hover:text-secondary"
                }`}
              >
                Markets
                <svg className="ml-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isMarketsOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-neutral/20 py-2 z-50">
                  <Link 
                    href="/markets/nonprofits" 
                    className="block px-4 py-2 text-sm text-neutral hover:bg-doqtra-beige transition-colors"
                    onClick={() => setIsMarketsOpen(false)}
                  >
                    Nonprofits & Charities
                  </Link>
                  <Link 
                    href="/markets/faith-based" 
                    className="block px-4 py-2 text-sm text-neutral hover:bg-doqtra-beige transition-colors"
                    onClick={() => setIsMarketsOpen(false)}
                  >
                    Faith-Based Organizations
                  </Link>
                  <Link 
                    href="/markets/enterprises" 
                    className="block px-4 py-2 text-sm text-neutral hover:bg-doqtra-beige transition-colors"
                    onClick={() => setIsMarketsOpen(false)}
                  >
                    Small to Mid-Sized Enterprises
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Contact Us Button */}
          <div className="hidden md:flex items-center">
            <Link 
              href="/contact" 
              className="flex items-center text-sm font-medium uppercase tracking-wide text-primary hover:text-secondary transition-colors"
            >
              <CalendarIcon />
              <span className="ml-2">Contact Us</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              className="text-primary hover:text-secondary focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral/20 py-4">
            <div className="space-y-2">
              <Link 
                href="/about" 
                className="block px-4 py-2 text-primary hover:bg-doqtra-beige transition-colors uppercase text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/clients" 
                className="block px-4 py-2 text-primary hover:bg-doqtra-beige transition-colors uppercase text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Clients
              </Link>
              <Link 
                href="/services" 
                className="block px-4 py-2 text-primary hover:bg-doqtra-beige transition-colors uppercase text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </Link>
              <div className="px-4 py-2">
                <div className="text-primary uppercase font-medium mb-2 text-sm">Markets</div>
                <div className="ml-4 space-y-1">
                  <Link 
                    href="/markets/nonprofits" 
                    className="block py-1 text-sm text-neutral-light hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Nonprofits & Charities
                  </Link>
                  <Link 
                    href="/markets/faith-based" 
                    className="block py-1 text-sm text-neutral-light hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Faith-Based Organizations
                  </Link>
                  <Link 
                    href="/markets/enterprises" 
                    className="block py-1 text-sm text-neutral-light hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Small to Mid-Sized Enterprises
                  </Link>
                </div>
              </div>
              <Link 
                href="/contact" 
                className="flex items-center px-4 py-2 text-primary hover:bg-doqtra-beige transition-colors uppercase text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <CalendarIcon />
                <span className="ml-2">Contact Us</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
