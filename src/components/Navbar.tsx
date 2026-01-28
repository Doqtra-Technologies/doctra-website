"use client";

import { useState, useCallback, useRef, useEffect, memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { openCalendlyPopup } from "@/utils/calendly";

// Memoized Calendar Icon Component
const CalendarIcon = memo(() => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
));

CalendarIcon.displayName = "CalendarIcon";

// Memoized Chevron Down Icon Component
const ChevronDownIcon = memo(() => (
  <svg className="ml-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
));

ChevronDownIcon.displayName = "ChevronDownIcon";

// Memoized Hamburger Icon Component
const HamburgerIcon = memo(() => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
));

HamburgerIcon.displayName = "HamburgerIcon";

export const CustomNavbar = memo(() => {
  const [isMarketsOpen, setIsMarketsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Memoized callbacks for better performance
  const toggleMarketsDropdown = useCallback(() => {
    setIsMarketsOpen(prev => !prev);
  }, []);

  const closeMarketsDropdown = useCallback(() => {
    setIsMarketsOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const handleLogoError = useCallback(() => {
    setLogoError(true);
  }, []);

  // Click outside handler for dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMarketsOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Keyboard navigation support
  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsMarketsOpen(false);
      setIsMobileMenuOpen(false);
    }
  }, []);

  return (
    <nav 
      className="w-full bg-doqtra-beige sticky top-0 z-50 shadow-sm border-b border-neutral/20"
      role="navigation"
      aria-label="Main navigation"
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center group" aria-label="Doqtra Home">
            <div className="flex items-center">
              {!logoError ? (
                <div className="relative">
                  <Image 
                    src="/DOQTRA-bgremove.svg" 
                    alt="Doqtra Logo"
                    width={64}
                    height={64}
                    className="mr-4 h-16 w-auto object-contain transition-all duration-300 group-hover:scale-105" 
                    onError={handleLogoError}
                    priority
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
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={toggleMarketsDropdown}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleMarketsDropdown();
                  }
                }}
                className={`text-sm font-medium uppercase tracking-wide transition-colors flex items-center ${
                  pathname.startsWith("/markets") 
                    ? "text-primary" 
                    : "text-primary hover:text-secondary"
                }`}
                aria-expanded={isMarketsOpen}
                aria-haspopup="true"
                aria-label="Markets menu"
              >
                Markets
                <ChevronDownIcon />
              </button>
              
              {isMarketsOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-neutral/20 py-2 z-50"
                  role="menu"
                  aria-label="Markets submenu"
                >
                  <Link 
                    href="/markets/nonprofits" 
                    className="block px-4 py-2 text-sm text-neutral hover:bg-doqtra-beige transition-colors"
                    onClick={closeMarketsDropdown}
                    role="menuitem"
                  >
                    Nonprofits & Charities
                  </Link>
                  <Link 
                    href="/markets/faith-based" 
                    className="block px-4 py-2 text-sm text-neutral hover:bg-doqtra-beige transition-colors"
                    onClick={closeMarketsDropdown}
                    role="menuitem"
                  >
                    Faith-Based Organizations
                  </Link>
                  <Link 
                    href="/markets/enterprises" 
                    className="block px-4 py-2 text-sm text-neutral hover:bg-doqtra-beige transition-colors"
                    onClick={closeMarketsDropdown}
                    role="menuitem"
                  >
                    Small to Mid-Sized Enterprises
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Contact Us Button */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={openCalendlyPopup}
              className="flex items-center bg-cta text-white px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide hover:bg-cta/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="Book a free consultation"
            >
              <CalendarIcon />
              <span className="ml-2">Contact Us</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              className="text-primary hover:text-secondary focus:outline-none"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle mobile menu"
            >
              <HamburgerIcon />
            </button>
          </div>
        </div>
        
        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div 
            id="mobile-menu"
            ref={mobileMenuRef}
            className="md:hidden bg-white border-t border-neutral/20 py-4"
            role="menu"
            aria-label="Mobile navigation menu"
          >
            <div className="space-y-2">
              <Link 
                href="/about" 
                className="block px-4 py-2 text-primary hover:bg-doqtra-beige transition-colors uppercase text-sm font-medium"
                onClick={closeMobileMenu}
                role="menuitem"
              >
                About
              </Link>
              <Link 
                href="/clients" 
                className="block px-4 py-2 text-primary hover:bg-doqtra-beige transition-colors uppercase text-sm font-medium"
                onClick={closeMobileMenu}
                role="menuitem"
              >
                Clients
              </Link>
              <Link 
                href="/services" 
                className="block px-4 py-2 text-primary hover:bg-doqtra-beige transition-colors uppercase text-sm font-medium"
                onClick={closeMobileMenu}
                role="menuitem"
              >
                Services
              </Link>
              <div className="px-4 py-2">
                <div className="text-primary uppercase font-medium mb-2 text-sm">Markets</div>
                <div className="ml-4 space-y-1">
                  <Link 
                    href="/markets/nonprofits" 
                    className="block py-1 text-sm text-neutral-light hover:text-primary transition-colors"
                    onClick={closeMobileMenu}
                    role="menuitem"
                  >
                    Nonprofits & Charities
                  </Link>
                  <Link 
                    href="/markets/faith-based" 
                    className="block py-1 text-sm text-neutral-light hover:text-primary transition-colors"
                    onClick={closeMobileMenu}
                    role="menuitem"
                  >
                    Faith-Based Organizations
                  </Link>
                  <Link 
                    href="/markets/enterprises" 
                    className="block py-1 text-sm text-neutral-light hover:text-primary transition-colors"
                    onClick={closeMobileMenu}
                    role="menuitem"
                  >
                    Small to Mid-Sized Enterprises
                  </Link>
                </div>
              </div>
              <button 
                onClick={() => {
                  openCalendlyPopup();
                  closeMobileMenu();
                }}
                className="flex items-center bg-cta text-white px-4 py-2 rounded-full mx-4 my-2 hover:bg-cta/90 transition-all duration-300 uppercase text-sm font-medium shadow-lg w-[calc(100%-2rem)]"
                role="menuitem"
                aria-label="Book a free consultation"
              >
                <CalendarIcon />
                <span className="ml-2">Contact Us</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
});

CustomNavbar.displayName = "CustomNavbar";
