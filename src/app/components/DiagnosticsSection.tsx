import React from 'react';
import AppImage from '@/components/ui/AppImage';

const equipment = [
{
  name: 'Cone Beam CT Scanner',
  description: '3D imaging with 10x less radiation than traditional CT. Full jaw and facial structure in one scan.',
  icon:
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>

},
{
  name: 'Digital X-Rays',
  description: '90% less radiation vs conventional X-rays. Instant results on-screen for same-visit diagnosis.',
  icon:
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>

},
{
  name: 'CEREC® CAD/CAM',
  description: 'Mill porcelain crowns, inlays, and veneers in-clinic within 90 minutes. No lab wait, no temporaries.',
  icon:
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>

},
{
  name: 'Intraoral Camera',
  description: 'High-definition 4K intraoral camera shows you exactly what we see — full transparency in diagnosis.',
  icon:
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>

},
{
  name: 'Laser Dentistry',
  description: 'Diode laser for painless gum treatments, cavity detection, and teeth whitening activation.',
  icon:
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>

},
{
  name: 'Panoramic Imaging',
  description: 'Full-mouth panoramic X-rays reveal hidden issues across all teeth, jaw, and TMJ in seconds.',
  icon:
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>

}];


export default function DiagnosticsSection() {
  return (
    <section id="technology" className="section-pad bg-background overflow-hidden">
      <div className="container-max">
        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block reveal">
              Advanced Technology
            </span>
            <h2 className="font-display text-display-lg text-foreground mb-5 sm:mb-6 reveal delay-100">
              Diagnostics You Can{' '}
              <span className="italic text-primary">Trust</span>
            </h2>
            <p className="text-muted-foreground font-medium leading-relaxed mb-7 sm:mb-8 reveal delay-200">
              We invest in Singapore&apos;s most advanced dental technology so our specialists can diagnose with precision and treat with confidence — often in the same visit.
            </p>

            {/* Equipment Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {equipment?.map((item, index) =>
              <div
                key={item?.name}
                className={`reveal delay-${Math.min((index + 1) * 100, 500)} flex items-start gap-3 sm:gap-4 p-4 bg-secondary rounded-2xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group`}>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {item?.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">{item?.name}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item?.description}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative reveal-scale delay-200 mt-4 lg:mt-0">
            {/* Main image */}
            <div className="relative rounded-4xl overflow-hidden shadow-teal-lg">
              <AppImage
                src="https://images.unsplash.com/photo-1663755785915-ef1748dda404"
                alt="Modern dental clinic interior with CEREC milling machine and digital diagnostic equipment in bright sterile environment"
                width={700}
                height={500}
                className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
            </div>

            {/* Floating stat card: Same-Day */}
            <div className="absolute -bottom-6 sm:-bottom-8 -left-4 sm:-left-8 glass rounded-3xl p-4 sm:p-5 shadow-teal animate-float">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-teal-gradient flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-foreground">90 min</div>
                  <div className="text-xs text-muted-foreground font-medium">Same-Day Crown</div>
                </div>
              </div>
            </div>

            {/* Floating stat card: Radiation */}
            <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 glass rounded-3xl p-4 sm:p-5 shadow-card animate-float-delayed">
              <div className="flex items-center gap-3">
                <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 sm:w-5 h-4 sm:h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-lg sm:text-xl font-bold text-foreground">90%</div>
                  <div className="text-xs text-muted-foreground font-medium">Less Radiation</div>
                </div>
              </div>
            </div>

            {/* Decorative ring */}
            <div className="absolute -bottom-12 -right-12 w-48 h-48 border-2 border-primary/20 rounded-full pointer-events-none hidden sm:block" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-2 border-primary/10 rounded-full pointer-events-none hidden sm:block" />
          </div>
        </div>

        {/* Same-Day Restoration Banner */}
        <div className="mt-16 sm:mt-20 bg-teal-gradient rounded-4xl p-6 sm:p-8 lg:p-12 reveal delay-100">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-5 sm:mb-6">
                <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="text-white text-xs font-bold uppercase tracking-widest">CEREC Technology</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-4">
                Same-Day Restorations —{' '}
                <span className="italic text-teal-light">No Return Visit Needed</span>
              </h3>
              <p className="text-white/80 font-medium leading-relaxed mb-6">
                Our in-clinic CEREC® milling machine designs and fabricates porcelain crowns, inlays, and veneers while you wait. Walk in with a broken tooth, walk out with a permanent restoration.
              </p>
              <a href="#booking" className="inline-flex items-center gap-2 bg-white text-primary px-6 sm:px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-secondary transition-all duration-300 shadow-lg min-h-[48px] touch-manipulation">
                Book Same-Day Appointment
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {[
              { step: '01', label: 'Digital Scan', desc: '3D impression in 2 min' },
              { step: '02', label: 'CAD Design', desc: 'Computer-designed crown' },
              { step: '03', label: 'Milled & Fitted', desc: 'Permanent ceramic in 90 min' }]?.
              map((s) =>
              <div key={s?.step} className="bg-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 text-white">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-teal-light mb-2">{s?.step}</div>
                  <div className="font-semibold text-xs sm:text-sm mb-1">{s?.label}</div>
                  <div className="text-xs text-white/70 hidden sm:block">{s?.desc}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}