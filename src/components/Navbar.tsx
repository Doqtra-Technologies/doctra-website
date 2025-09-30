"use client";

import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { useState } from "react";

export function CustomNavbar() {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="w-full bg-white shadow-lg border-b-2 border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            {!logoError ? (
              <img 
                src="/DOQTRA-logo.png" 
                className="mr-3 h-8 w-auto" 
                alt="Doqtra Logo" 
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="mr-3 h-8 w-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
            )}
            <span className="text-xl font-bold text-gray-900 uppercase">DOQTRA</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-900 font-medium hover:text-blue-600 transition-colors uppercase">Home</a>
            <a href="/about" className="text-gray-700 hover:text-blue-600 transition-colors uppercase">About</a>
            <a href="/clients" className="text-gray-700 hover:text-blue-600 transition-colors uppercase">Clients</a>
            <a href="/services" className="text-gray-700 hover:text-blue-600 transition-colors uppercase">Services</a>
            <a href="/services" className="text-gray-700 hover:text-blue-600 transition-colors uppercase">Our Solutions</a>
            <a href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg uppercase transition-colors">
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-blue-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
