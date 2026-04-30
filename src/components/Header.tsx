'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const serviceCategories = [
  { href: '/services/orthodontics', label: 'Orthodontics', icon: '🦷', desc: 'Braces & aligners' },
  { href: '/services/implants', label: 'Dental Implants', icon: '🔩', desc: 'Permanent tooth replacement' },
  { href: '/services/cosmetic', label: 'Cosmetic Dentistry', icon: '✨', desc: 'Smile makeovers' },
  { href: '/services/wisdom', label: 'Wisdom Tooth', icon: '🪥', desc: 'Extraction & care' },
  { href: '/services/rootcanal', label: 'Root Canal', icon: '💉', desc: 'Pain-free treatment' },
  { href: '/services/scaling', label: 'Scaling & Polishing', icon: '🌟', desc: 'Deep cleaning' },
  { href: '/services/sameday', label: 'Same-Day Emergency', icon: '🚨', desc: 'Urgent dental care' },
  { href: '/services/teledentistry', label: 'Teledentistry', icon: '💻', desc: 'Online consultations' },
];

const navLinks = [
  { href: '#specialists', label: 'Our Specialists' },
  { href: '#technology', label: 'Technology' },
  { href: '#about', label: 'About Us' },
  { href: '#location', label: 'Location' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-xl shadow-lg border-b border-gray-100'
            : 'bg-gradient-to-b from-black/30 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${scrolled ? 'bg-primary/10' : 'bg-white/20'}`}>
              <AppLogo size={28} className="transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="hidden sm:block">
              <span className={`font-display text-lg font-bold tracking-tight transition-colors duration-300 block leading-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                Universal Dental
              </span>
              <span className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 ${scrolled ? 'text-primary' : 'text-white/70'}`}>
                Surgery
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                onMouseEnter={() => setServicesOpen(true)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  scrolled
                    ? 'text-gray-700 hover:text-primary hover:bg-primary/5' :'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                Services
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Panel */}
              <div
                onMouseLeave={() => setServicesOpen(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-200 origin-top ${
                  servicesOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <div className="p-2">
                  <div className="px-4 py-3 border-b border-gray-50 mb-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Our Services</p>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {serviceCategories.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setServicesOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary/5 group/item transition-all duration-150"
                      >
                        <span className="text-xl flex-shrink-0">{service.icon}</span>
                        <div>
                          <p className="text-sm font-semibold text-gray-800 group-hover/item:text-primary transition-colors">{service.label}</p>
                          <p className="text-xs text-gray-400">{service.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="px-4 py-3 mt-1 border-t border-gray-50">
                    <Link
                      href="#services"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                    >
                      View All Services
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  scrolled
                    ? 'text-gray-700 hover:text-primary hover:bg-primary/5' :'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#booking"
              className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                scrolled
                  ? 'bg-primary text-white hover:bg-teal-700 shadow-md hover:shadow-lg hover:-translate-y-0.5'
                  : 'bg-white text-primary hover:bg-white/90 shadow-lg'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Now
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 ${
                scrolled
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' :'bg-white/20 text-white hover:bg-white/30'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-40 w-80 bg-white shadow-2xl lg:hidden transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div>
              <p className="font-bold text-gray-900 text-base">Universal Dental</p>
              <p className="text-xs text-primary font-medium">Surgery</p>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col px-4 py-4 gap-1 flex-1">
            {/* Services Accordion */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-gray-800 font-semibold hover:bg-primary/5 hover:text-primary transition-all duration-200"
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">🦷</span>
                  Services
                </span>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 ml-4 pl-4 border-l-2 border-primary/20 space-y-0.5">
                  {serviceCategories.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={handleNavClick}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:text-primary hover:bg-primary/5 transition-all duration-150"
                    >
                      <span className="text-base">{service.icon}</span>
                      <div>
                        <p className="text-sm font-medium">{service.label}</p>
                        <p className="text-xs text-gray-400">{service.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-gray-800 font-semibold hover:bg-primary/5 hover:text-primary transition-all duration-200 min-h-[44px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="px-4 pb-8 pt-4 border-t border-gray-100">
            <a
              href="#booking"
              onClick={handleNavClick}
              className="flex items-center justify-center gap-2 w-full px-4 py-3.5 rounded-2xl bg-primary text-white font-bold text-sm hover:bg-teal-700 transition-colors duration-200 shadow-md"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </>
  );
}