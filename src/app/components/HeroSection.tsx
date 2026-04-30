'use client';

import React, { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';

const rotatingWords = ['Trusted', 'Caring', 'Modern', 'Gentle', 'Expert'];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % rotatingWords?.length);
        setVisible(true);
      }, 400);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label="Universal Dental Surgery Hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09"
          alt="Modern dental clinic treatment room with advanced equipment, bright clinical lighting, pristine white surfaces, deep teal accents, professional dental chair"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />
        {/* Multi-layer scrim for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/85 via-charcoal/65 to-primary/55" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-t from-[#F8FAFB] to-transparent" />
      </div>
      {/* Floating decorative circles */}
      <div className="absolute top-1/3 right-1/4 w-32 sm:w-64 h-32 sm:h-64 rounded-full bg-teal-400/10 blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-48 sm:w-96 h-48 sm:h-96 rounded-full bg-primary/10 blur-3xl animate-float-delayed pointer-events-none" />
      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-16 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-6 sm:mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-ring flex-shrink-0" />
            <span className="text-xs font-semibold text-white tracking-widest uppercase">
              24/7 Booking Available
            </span>
          </div>

          {/* Headline with rotating words */}
          <h1 className="font-display text-white leading-[0.95] mb-5 sm:mb-6 animate-fade-in-up" style={{ fontSize: 'clamp(2.2rem, 8vw, 5.5rem)', animationDelay: '100ms' }}>
            Your{' '}
            <span
              className="italic text-teal-light inline-block transition-all duration-400"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(-10px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
                minWidth: '5ch',
                display: 'inline-block'
              }}>
              {rotatingWords?.[wordIndex]}
            </span>
            <br />
            Dental Partner
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-white font-medium leading-relaxed mb-8 sm:mb-10 max-w-lg animate-fade-in-up" style={{ animationDelay: '200ms', textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>
            Comprehensive dental care at Universal Dental Surgery — specialist dentists, cutting-edge diagnostics, same-day restorations, and teledentistry, all in one clinic since 2001.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 sm:px-8 py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-teal-dark transition-all duration-300 shadow-lg shadow-teal-900/40 hover:shadow-xl hover:-translate-y-0.5 min-h-[52px] touch-manipulation">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Appointment
            </a>
            <a
              href="tel:+6567911966"
              className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-md border border-white/40 text-white px-6 sm:px-8 py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-white/30 transition-all duration-300 min-h-[52px] touch-manipulation">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
              </svg>
              Call +65 6791 1966
            </a>
          </div>
        </div>

        {/* Floating Stats Row */}
        <div className="mt-10 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: '450ms' }}>
          {[
          { value: '20+', label: 'Years of Excellence', icon: '🏆' },
          { value: '15,000+', label: 'Patients Cared For', icon: '😊' },
          { value: '8', label: 'Specialist Dentists', icon: '👨‍⚕️' },
          { value: '24/7', label: 'Teledentistry Access', icon: '📱' }]?.
          map((stat) =>
          <div key={stat?.label} className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl px-3 sm:px-5 py-3 sm:py-4 text-white">
              <div className="text-lg sm:text-xl mb-1">{stat?.icon}</div>
              <div className="font-display text-xl sm:text-2xl font-bold text-teal-light">{stat?.value}</div>
              <div className="text-xs text-white font-medium mt-0.5 leading-tight">{stat?.label}</div>
            </div>
          )}
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-float">
        <span className="text-white/70 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-6 sm:h-8 bg-gradient-to-b from-white/70 to-transparent" />
      </div>
    </section>);


}