'use client';

import React from 'react';

const reviews = [
  {
    name: 'Priya Subramaniam',
    date: '2 weeks ago',
    rating: 5,
    text: 'Excellent service at Universal Dental Surgery! Dr. Tan was very thorough and explained everything clearly. The clinic is clean, modern, and the staff are friendly. Highly recommend for families in Jurong West.',
    avatar: 'PS',
    avatarColor: 'bg-purple-500',
  },
  {
    name: 'Marcus Lim',
    date: '1 month ago',
    rating: 5,
    text: 'Had my wisdom tooth extracted here. The procedure was smooth and pain-free. Dr. Rajan was professional and reassuring throughout. Recovery was quick. Will definitely return for my regular check-ups.',
    avatar: 'ML',
    avatarColor: 'bg-blue-500',
  },
  {
    name: 'Nurul Huda',
    date: '3 weeks ago',
    rating: 5,
    text: 'Brought my kids here for their first dental visit and they loved it! The dentists are so patient and gentle with children. The clinic has a warm, welcoming atmosphere. Great experience overall.',
    avatar: 'NH',
    avatarColor: 'bg-emerald-500',
  },
  {
    name: 'David Chong',
    date: '2 months ago',
    rating: 5,
    text: 'Got a CEREC crown done in a single visit — absolutely amazing technology. No need to come back for a second appointment. The crown fits perfectly. The team is knowledgeable and efficient.',
    avatar: 'DC',
    avatarColor: 'bg-orange-500',
  },
  {
    name: 'Siti Rahimah',
    date: '1 month ago',
    rating: 5,
    text: 'Been coming to this clinic for over 5 years. The continuity of care is what keeps me coming back — they remember your history and genuinely care about your long-term oral health. Trustworthy and professional.',
    avatar: 'SR',
    avatarColor: 'bg-rose-500',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-[#D4A853]' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function LocationSection() {
  return (
    <section id="location" className="section-pad bg-background">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block reveal">
            Find Us
          </span>
          <h2 className="font-display text-display-lg text-foreground mb-4 reveal delay-100">
            Visit Us in{' '}
            <span className="italic text-primary">Jurong West</span>
          </h2>
          <p className="text-muted-foreground font-medium leading-relaxed reveal delay-200">
            Conveniently located in Jurong West, Universal Dental Surgery is easily accessible by MRT and bus.
          </p>
        </div>

        {/* Map + Contact Info Grid */}
        <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {/* Map Embed — takes 3 cols */}
          <div className="lg:col-span-3 reveal">
            <div className="rounded-4xl overflow-hidden shadow-card border border-border h-full min-h-[300px] sm:min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.724955330875!2d103.68884811162648!3d1.3413853986402668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da0f99640b3d47%3A0x6a2eb51bbdf1e062!2sUniversal%20Dental%20Surgery%20(Jurong%20West)!5e0!3m2!1sen!2sin!4v1777541773841!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Universal Dental Surgery Location Map"
              />
            </div>
          </div>

          {/* Contact Details — takes 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-4 sm:gap-5 reveal delay-200">
            {/* Address Card */}
            <div className="bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1 uppercase tracking-wider">Address</h3>
                  <p className="text-foreground font-medium text-sm leading-relaxed">
                    Universal Dental Surgery (Jurong West)<br />
                    960 Jurong West Street 92<br />
                    #02-172, Singapore 640960
                  </p>
                  <a
                    href="https://maps.app.goo.gl/83UPb4j6cS7MPLU47"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 text-primary text-xs font-semibold hover:underline min-h-[44px]"
                  >
                    Get Directions
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1 uppercase tracking-wider">Phone</h3>
                  <a href="tel:+6567911966" className="text-foreground font-bold text-lg hover:text-primary transition-colors min-h-[44px] flex items-center">
                    +65 6791 1966
                  </a>
                  <p className="text-muted-foreground text-xs mt-1">Mon–Fri 8:30am–8pm · Sat–Sun 9am–5pm</p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-sm mb-3 uppercase tracking-wider">Opening Hours</h3>
                  <div className="space-y-1.5">
                    {[
                      { day: 'Mon – Fri', hours: '8:30 am – 8:00 pm' },
                      { day: 'Saturday', hours: '9:00 am – 5:00 pm' },
                      { day: 'Sunday', hours: '9:00 am – 1:00 pm' },
                      { day: 'Public Holidays', hours: 'Closed' },
                    ].map((item) => (
                      <div key={item.day} className="flex justify-between items-center text-sm gap-2">
                        <span className="text-muted-foreground font-medium">{item.day}</span>
                        <span className={`font-semibold ${item.hours === 'Closed' ? 'text-red-500' : 'text-foreground'}`}>{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps CTA */}
            <a
              href="https://maps.app.goo.gl/83UPb4j6cS7MPLU47"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-primary text-white rounded-3xl p-4 font-semibold text-sm hover:bg-teal-dark transition-all duration-300 shadow-lg min-h-[52px] touch-manipulation"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              View on Google Maps
            </a>
          </div>
        </div>

        {/* Google Reviews Section */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
            <div className="reveal">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block">
                Google Reviews
              </span>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground">
                What Our Patients{' '}
                <span className="italic text-primary">Are Saying</span>
              </h3>
            </div>
            {/* Overall Rating */}
            <div className="reveal delay-100 flex items-center gap-4 bg-card border border-border rounded-2xl px-5 sm:px-6 py-4 shadow-card self-start">
              <div className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-foreground">4.9</div>
                <div className="flex justify-center mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#D4A853]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <div className="text-muted-foreground text-xs mt-1">2,847 reviews</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="flex items-center gap-2">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span className="text-foreground font-bold text-sm">Google</span>
              </div>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {reviews.map((review, index) => (
              <div
                key={review.name}
                className={`reveal delay-${Math.min((index + 1) * 100, 500)} bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300`}
              >
                {/* Reviewer */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full ${review.avatarColor} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{review.name}</div>
                    <div className="text-muted-foreground text-xs">{review.date}</div>
                  </div>
                  {/* Google G icon */}
                  <div className="ml-auto">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  </div>
                </div>
                <StarRating rating={review.rating} />
                <p className="text-foreground text-sm leading-relaxed mt-3">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {/* CTA to Google Reviews */}
          <div className="mt-8 sm:mt-10 text-center reveal delay-300">
            <a
              href="https://maps.app.goo.gl/83UPb4j6cS7MPLU47"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary px-6 sm:px-8 py-4 rounded-full font-semibold text-sm hover:bg-primary hover:text-white transition-all duration-300 min-h-[52px] touch-manipulation"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor" />
              </svg>
              Read All Reviews on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
