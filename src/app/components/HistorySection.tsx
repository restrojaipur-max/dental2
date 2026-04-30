import React from 'react';
import AppImage from '@/components/ui/AppImage';

const milestones = [
{
  year: '2001',
  title: 'Clinic Founded',
  description: 'Universal Dental Surgery opens its doors at Jurong West with 2 dentists and a vision for patient-centred care.'
},
{
  year: '2007',
  title: 'Specialist Wing Opens',
  description: 'Expanded to include MOH-accredited specialists in orthodontics, oral surgery, and periodontics.'
},
{
  year: '2013',
  title: 'Digital Dentistry Pioneer',
  description: 'First clinic in Singapore to adopt CEREC® same-day crown technology for in-clinic restorations.'
},
{
  year: '2018',
  title: 'Cone Beam CT Installed',
  description: '3D diagnostic imaging enables more precise treatment planning for implants and surgical cases.'
},
{
  year: '2022',
  title: 'Teledentistry Launched',
  description: 'Launched Singapore\'s first integrated dental telemedicine platform for 24/7 patient access.'
},
{
  year: '2025',
  title: '15,000 Patients Milestone',
  description: 'Celebrating 15,000+ patients across 2 generations of families. Continuity of care is our core promise.'
}];


export default function HistorySection() {
  return (
    <section id="about" className="section-pad bg-background">
      <div className="container-max">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 sm:mb-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block reveal">
              Our Story
            </span>
            <h2 className="font-display text-display-lg text-foreground mb-5 sm:mb-6 reveal delay-100">
              20+ Years of{' '}
              <span className="italic text-primary">Continuity of Care</span>
            </h2>
            <p className="text-muted-foreground font-medium leading-relaxed mb-5 sm:mb-6 reveal delay-200">
              Founded in 2001, Universal Dental Surgery has grown from a neighbourhood practice into a trusted specialist dental clinic in Jurong West — while never losing sight of what matters most: knowing your patient.
            </p>
            <p className="text-muted-foreground font-medium leading-relaxed reveal delay-300">
              We maintain comprehensive digital records for every patient, ensuring that whichever specialist you see, they have your complete dental history. Families have trusted us across generations — parents bring their children, and those children now bring their own.
            </p>
          </div>

          {/* Right: Image */}
          <div className="relative reveal-scale delay-200 mt-4 lg:mt-0">
            <div className="rounded-4xl overflow-hidden shadow-teal-lg">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1b1b1c608-1772033908134.png"
                alt="Warm dental clinic reception area with smiling staff and welcoming bright interior in Singapore"
                width={650}
                height={450}
                className="w-full h-auto object-cover" />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-6 left-4 right-4 sm:left-6 sm:right-6 glass rounded-3xl p-4 sm:p-6 shadow-card">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                {[
                { value: '2001', label: 'Established' },
                { value: '3 Gen', label: 'Family Patients' },
                { value: '99%', label: 'Retention Rate' }]?.
                map((stat) =>
                <div key={stat?.label}>
                    <div className="font-display text-lg sm:text-xl font-bold text-primary">{stat?.value}</div>
                    <div className="text-xs text-muted-foreground font-medium mt-0.5">{stat?.label}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-20 sm:mt-24">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground text-center mb-12 sm:mb-16 reveal">
            Our Journey Through the Years
          </h3>

          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            {/* Horizontal line */}
            <div className="absolute top-8 left-0 right-0 h-px bg-border" />

            <div className="grid grid-cols-6 gap-6">
              {milestones?.map((milestone, index) =>
              <div
                key={milestone?.year}
                className={`reveal delay-${Math.min(index * 100, 500)} relative pt-16`}>
                  {/* Dot */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-teal" />
                  {/* Year */}
                  <div className="font-display text-lg font-bold text-primary mb-2">{milestone?.year}</div>
                  <h4 className="font-semibold text-foreground text-sm mb-2">{milestone?.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{milestone?.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-5 sm:space-y-6">
            {milestones?.map((milestone, index) =>
            <div
              key={milestone?.year}
              className={`reveal delay-${Math.min(index * 100, 400)} flex gap-4`}>
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0 mt-1" />
                  <div className="w-px flex-1 bg-border mt-2" />
                </div>
                <div className="pb-5 sm:pb-6">
                  <div className="font-display text-base font-bold text-primary mb-1">{milestone?.year}</div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{milestone?.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{milestone?.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Continuity of Care Banner */}
        <div className="mt-16 sm:mt-20 grid lg:grid-cols-2 gap-7 sm:gap-8 bg-secondary rounded-4xl p-6 sm:p-8 lg:p-12 border border-border reveal delay-100">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 sm:mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground mb-4">Your Complete Dental History, Always Accessible</h3>
            <p className="text-muted-foreground font-medium leading-relaxed">
              Every visit, every X-ray, every treatment note — securely stored and instantly accessible by any of our specialists. No need to repeat your history. We remember so you don&apos;t have to.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
            { icon: '🗂️', title: 'Lifetime Records', desc: 'Complete treatment history from your first visit' },
            { icon: '🔒', title: 'PDPA Compliant', desc: 'Your data protected under Singapore PDPA' },
            { icon: '👨‍👩‍👧', title: 'Family Profiles', desc: 'Link family members for coordinated care' },
            { icon: '📲', title: 'Patient Portal', desc: 'Access your records anytime via our app' }]?.
            map((item) =>
            <div key={item?.title} className="bg-card rounded-2xl p-4 border border-border">
                <div className="text-2xl mb-2">{item?.icon}</div>
                <h4 className="font-semibold text-foreground text-sm mb-1">{item?.title}</h4>
                <p className="text-xs text-muted-foreground">{item?.desc}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}