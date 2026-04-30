import React from 'react';
import AppImage from '@/components/ui/AppImage';

const services = [
{
  id: 'orthodontics',
  title: 'Orthodontics & Invisalign',
  description: 'Straighten your smile discreetly with clear aligners or traditional braces. MOH-accredited orthodontic specialists.',
  badge: 'Most Popular',
  badgeColor: 'bg-gold text-charcoal',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bbe623ac-1768452157307.png",
  alt: 'Dental orthodontics clear aligner trays on white clinical background',
  colSpan: 'md:col-span-1 lg:col-span-1',
  rowSpan: 'lg:row-span-2',
  tall: true
},
{
  id: 'implants',
  title: 'Dental Implants',
  description: 'Permanent, natural-looking tooth replacement. From single implants to full-arch restorations.',
  badge: 'Medisave Claimable',
  badgeColor: 'bg-emerald-100 text-emerald-700',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1abcfda34-1774576994596.png",
  alt: 'Dental implant model showing titanium post in jaw bone clinical illustration',
  colSpan: 'md:col-span-1 lg:col-span-2',
  rowSpan: '',
  tall: false
},
{
  id: 'cosmetic',
  title: 'Cosmetic Dentistry',
  description: 'Veneers, teeth whitening, smile makeovers. Transform your confidence in as few as 2 visits.',
  badge: null,
  badgeColor: '',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17daf9e56-1768025812303.png",
  alt: 'Beautiful bright white smile close-up showing perfect teeth cosmetic dentistry result',
  colSpan: 'md:col-span-1 lg:col-span-1',
  rowSpan: '',
  tall: false
},
{
  id: 'wisdom',
  title: 'Wisdom Tooth Surgery',
  description: 'Minimally invasive extraction by oral surgeons. Medisave claimable. Same-day discharge.',
  badge: 'Medisave Claimable',
  badgeColor: 'bg-emerald-100 text-emerald-700',
  image: null,
  alt: '',
  colSpan: 'md:col-span-1 lg:col-span-1',
  rowSpan: '',
  tall: false,
  isText: true
},
{
  id: 'rootcanal',
  title: 'Root Canal Treatment',
  description: 'Pain-free root canal therapy using rotary endodontics. Preserve your natural tooth.',
  badge: null,
  badgeColor: '',
  image: null,
  alt: '',
  colSpan: 'md:col-span-1 lg:col-span-1',
  rowSpan: '',
  tall: false,
  isText: true
},
{
  id: 'scaling',
  title: 'Scaling & Polishing',
  description: 'Professional cleaning from SGD 80. Prevent gum disease and maintain long-term oral health.',
  badge: 'From SGD 80',
  badgeColor: 'bg-primary/10 text-primary',
  image: null,
  alt: '',
  colSpan: 'md:col-span-1 lg:col-span-1',
  rowSpan: '',
  tall: false,
  isText: true
},
{
  id: 'sameday',
  title: 'Same-Day Restorations',
  description: 'CEREC® CAD/CAM technology delivers porcelain crowns and inlays in a single appointment — no temporaries needed.',
  badge: '1-Visit Crown',
  badgeColor: 'bg-gold/20 text-[#8B6914]',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19a4009bd-1765000247126.png",
  alt: 'CEREC dental milling machine creating ceramic crown restoration in modern clinic',
  colSpan: 'md:col-span-2 lg:col-span-2',
  rowSpan: '',
  tall: false,
  wide: true
},
{
  id: 'teledentistry',
  title: 'Teledentistry',
  description: 'Consult our dentists from home via secure video call. Get prescriptions, referrals, and follow-up care 24/7.',
  badge: '24/7 Access',
  badgeColor: 'bg-primary text-white',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_125581a5b-1772081362714.png",
  alt: 'Doctor on video call telemedicine consultation on laptop screen in bright modern setting',
  colSpan: 'md:col-span-2 lg:col-span-2',
  rowSpan: '',
  tall: false,
  wide: true
}];


const serviceIcons: Record<string, JSX.Element> = {
  wisdom:
  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>,

  rootcanal:
  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.829c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>,

  scaling:
  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>

};

export default function ServicesSection() {
  return (
    <section id="services" className="section-pad bg-background">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
          <div className="reveal">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block">
              Our Services
            </span>
            <h2 className="font-display text-display-lg text-foreground">
              Comprehensive Care{' '}
              <span className="italic text-primary">Under One Roof</span>
            </h2>
          </div>
          <p className="text-muted-foreground font-medium max-w-sm leading-relaxed reveal delay-200">
            From routine check-ups to complex oral surgery — all delivered by MOH-accredited specialists in a single, trusted clinic.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 auto-rows-auto">
          
          {/* Card 1: Orthodontics — col-1 row-span-2 */}
          <div className="bento-card reveal lg:row-span-2 rounded-4xl overflow-hidden bg-card border border-border shadow-card group cursor-pointer min-h-[300px] sm:min-h-[340px] lg:min-h-0 flex flex-col">
            <div className="relative flex-1 overflow-hidden min-h-[180px] sm:min-h-[200px] lg:min-h-[280px]">
              <AppImage
                src={services[0].image!}
                alt={services[0].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
              {services[0].badge &&
              <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${services[0].badgeColor}`}>
                  {services[0].badge}
                </div>
              }
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{services[0].title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{services[0].description}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-primary text-sm font-semibold group-hover:gap-2 transition-all min-h-[44px]">
                Learn more
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: Dental Implants — col-span-2 */}
          <div className="bento-card reveal delay-100 sm:col-span-1 lg:col-span-2 rounded-4xl overflow-hidden bg-card border border-border shadow-card group cursor-pointer">
            <div className="relative h-48 sm:h-52 overflow-hidden">
              <AppImage
                src={services[1].image!}
                alt={services[1].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 to-transparent" />
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                {services[1].badge &&
                <div className={`mb-3 self-start px-3 py-1 rounded-full text-xs font-bold ${services[1].badgeColor}`}>
                    {services[1].badge}
                  </div>
                }
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-1">{services[1].title}</h3>
                <p className="text-sm text-white/80 leading-relaxed max-w-xs">{services[1].description}</p>
              </div>
            </div>
          </div>

          {/* Card 3: Cosmetic Dentistry */}
          <div className="bento-card reveal delay-200 rounded-4xl overflow-hidden bg-card border border-border shadow-card group cursor-pointer">
            <div className="relative h-48 sm:h-52 overflow-hidden">
              <AppImage
                src={services[2].image!}
                alt={services[2].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <h3 className="font-display text-xl font-semibold text-white">{services[2].title}</h3>
                <p className="text-xs text-white/75 mt-1">{services[2].description}</p>
              </div>
            </div>
          </div>

          {/* Card 4: Wisdom Tooth — text card */}
          <div className="bento-card reveal delay-100 rounded-4xl bg-secondary border border-border shadow-card group cursor-pointer p-5 sm:p-6 flex flex-col justify-between min-h-[160px] sm:min-h-[180px]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                {serviceIcons.wisdom}
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{services[3].title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{services[3].description}</p>
            </div>
            <div className={`mt-4 self-start px-3 py-1 rounded-full text-xs font-bold ${services[3].badgeColor}`}>
              {services[3].badge}
            </div>
          </div>

          {/* Card 5: Root Canal — text card */}
          <div className="bento-card reveal delay-200 rounded-4xl bg-card border border-border shadow-card group cursor-pointer p-5 sm:p-6 flex flex-col justify-between min-h-[160px] sm:min-h-[180px]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                {serviceIcons.rootcanal}
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{services[4].title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{services[4].description}</p>
            </div>
          </div>

          {/* Card 6: Scaling & Polishing — text card */}
          <div className="bento-card reveal delay-300 rounded-4xl bg-card border border-border shadow-card group cursor-pointer p-5 sm:p-6 flex flex-col justify-between min-h-[160px] sm:min-h-[180px]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                {serviceIcons.scaling}
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{services[5].title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{services[5].description}</p>
            </div>
            <div className={`mt-4 self-start px-3 py-1 rounded-full text-xs font-bold ${services[5].badgeColor}`}>
              {services[5].badge}
            </div>
          </div>

          {/* Card 7: Same-Day Restorations — col-span-2 */}
          <div className="bento-card reveal delay-100 sm:col-span-2 rounded-4xl overflow-hidden bg-teal-gradient border-0 shadow-teal-lg group cursor-pointer">
            <div className="relative h-48 sm:h-56 overflow-hidden">
              <AppImage
                src={services[6].image!}
                alt={services[6].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-40"
                sizes="(max-width: 640px) 100vw, 50vw" />
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
                <div className={`self-start px-3 py-1 rounded-full text-xs font-bold ${services[6].badgeColor}`}>
                  {services[6].badge}
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-2">{services[6].title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed max-w-xs">{services[6].description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 8: Teledentistry — col-span-2 */}
          <div className="bento-card reveal delay-200 sm:col-span-2 rounded-4xl overflow-hidden bg-card border border-border shadow-card group cursor-pointer">
            <div className="relative h-48 sm:h-56 overflow-hidden">
              <AppImage
                src={services[7].image!}
                alt={services[7].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-l from-charcoal/80 to-transparent" />
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between items-end text-right">
                <div className={`self-end px-3 py-1 rounded-full text-xs font-bold ${services[7].badgeColor}`}>
                  {services[7].badge}
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-2">{services[7].title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed max-w-xs">{services[7].description}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10 sm:mt-12 reveal delay-300">
          <a href="#booking" className="btn-primary inline-flex items-center gap-2 touch-manipulation">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book a Consultation
          </a>
        </div>
      </div>
    </section>);

}