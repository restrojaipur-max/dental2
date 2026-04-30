'use client';

import React, { useState } from 'react';

export default function BookingSection() {
  const [activeTab, setActiveTab] = useState<'appointment' | 'contact'>('appointment');

  const appointmentFormUrl =
    'https://docs.google.com/forms/d/e/1FAIpQLSdjj09xzjHIX-awVFeFQ79xHXCRTwEMLpXUaAH-_lcV8oVpFA/viewform?usp=publish-editor&embedded=true';

  return (
    <section id="booking" className="section-pad bg-background">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Info */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block reveal">
              24/7 Booking
            </span>
            <h2 className="font-display text-display-lg text-foreground mb-5 sm:mb-6 reveal delay-100">
              Book Your Appointment{' '}
              <span className="italic text-primary">Anytime</span>
            </h2>
            <p className="text-muted-foreground font-medium leading-relaxed mb-7 sm:mb-8 reveal delay-200">
              Use our 24/7 online booking form or call us directly. For urgent dental emergencies, our teledentistry line is available round the clock.
            </p>

            {/* Contact info cards */}
            <div className="space-y-3 sm:space-y-4 mb-7 sm:mb-8">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                    </svg>
                  ),
                  label: 'Main Line',
                  value: '+65 6791 1966',
                  sub: 'Mon–Fri 8:30am–8pm, Sat–Sun 9am–5pm',
                  href: 'tel:+6567911966',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: 'Teledentistry 24/7',
                  value: '+65 6900 5678',
                  sub: 'Available 24 hours, 7 days a week',
                  href: 'tel:+6569005678',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: 'Email',
                  value: 'hello@universaldentalsurgery.sg',
                  sub: 'We reply within 2 hours during clinic hours',
                  href: 'mailto:hello@universaldentalsurgery.sg',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: 'Location',
                  value: '960 Jurong West Street 92, #02-172',
                  sub: 'Singapore 640960 · Near Jurong West MRT',
                  href: 'https://maps.app.goo.gl/83UPb4j6cS7MPLU47',
                },
              ]?.map((item) => (
                <a
                  key={item?.label}
                  href={item?.href}
                  className="reveal flex items-start gap-3 sm:gap-4 p-4 bg-secondary rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 group min-h-[64px] touch-manipulation"
                  target={item?.href?.startsWith('https') ? '_blank' : undefined}
                  rel={item?.href?.startsWith('https') ? 'noopener noreferrer' : undefined}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {item?.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-0.5">{item?.label}</div>
                    <div className="font-semibold text-foreground text-sm break-words">{item?.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{item?.sub}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Accepted Insurance */}
            <div className="reveal delay-300 p-4 sm:p-5 bg-card border border-border rounded-2xl">
              <h4 className="font-semibold text-foreground text-sm mb-3">Insurance & Payment</h4>
              <div className="flex flex-wrap gap-2">
                {['Medisave', 'AIA', 'Prudential', 'HSBC Healthshield', 'Great Eastern', 'NTUC Income', 'Singlife']?.map(
                  (ins) => (
                    <span key={ins} className="px-3 py-1.5 bg-secondary border border-border rounded-full text-xs font-medium text-foreground">
                      {ins}
                    </span>
                  )
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Wisdom tooth surgery and select procedures are Medisave claimable.</p>
            </div>
          </div>

          {/* Right: Google Form */}
          <div className="reveal-scale delay-200">
            {/* Tab switcher */}
            <div className="flex gap-2 mb-5 sm:mb-6 bg-secondary p-1.5 rounded-2xl border border-border">
              <button
                onClick={() => setActiveTab('appointment')}
                className={`flex-1 py-3 px-3 sm:px-4 rounded-xl text-sm font-semibold transition-all duration-300 min-h-[48px] touch-manipulation ${
                  activeTab === 'appointment' ?'bg-primary text-white shadow-teal' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                📅 Book Appointment
              </button>
              <button
                onClick={() => setActiveTab('contact')}
                className={`flex-1 py-3 px-3 sm:px-4 rounded-xl text-sm font-semibold transition-all duration-300 min-h-[48px] touch-manipulation ${
                  activeTab === 'contact' ?'bg-primary text-white shadow-teal' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                💬 Contact Us
              </button>
            </div>

            <div className="bg-card border border-border rounded-4xl overflow-hidden shadow-card">
              {/* Form header */}
              <div className="bg-teal-gradient px-5 sm:px-6 py-4 sm:py-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    {activeTab === 'appointment' ? (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-white font-semibold text-base sm:text-lg">
                      {activeTab === 'appointment' ? '24/7 Appointment Booking' : 'Get In Touch'}
                    </h3>
                    <p className="text-white/70 text-xs">
                      {activeTab === 'appointment' ?'We confirm within 2 hours during clinic hours' :'Our team responds within 2 hours'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Embedded Google Form */}
              <div className="p-3 sm:p-4">
                <iframe
                  src={appointmentFormUrl}
                  width="100%"
                  height="600"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  title={activeTab === 'appointment' ? 'Book Appointment' : 'Contact Us'}
                  className="rounded-2xl"
                  loading="lazy"
                >
                  Loading form…
                </iframe>
              </div>

              {/* Footer note */}
              <div className="px-5 sm:px-6 pb-5">
                <p className="text-xs text-muted-foreground text-center">
                  🔒 Your information is protected under Singapore&apos;s PDPA. We never share your data with third parties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}