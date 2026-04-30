'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ServicesSection from '@/app/components/ServicesSection';
import SpecialistsSection from '@/app/components/SpecialistsSection';
import DiagnosticsSection from '@/app/components/DiagnosticsSection';
import TeledentistrySection from '@/app/components/TeledentistrySection';
import HistorySection from '@/app/components/HistorySection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import BookingSection from '@/app/components/BookingSection';
import LocationSection from '@/app/components/LocationSection';
import ScrollRevealInit from '@/app/components/ScrollRevealInit';

export default function HomePage() {
  return (
    <>
      <ScrollRevealInit />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <SpecialistsSection />
        <DiagnosticsSection />
        <TeledentistrySection />
        <HistorySection />
        <TestimonialsSection />
        <LocationSection />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}