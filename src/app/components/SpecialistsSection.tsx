import React from 'react';
import AppImage from '@/components/ui/AppImage';

const specialists = [
{
  name: 'Dr. Mei Ling Tan',
  credentials: 'BDS (NUS), MDS Orthodontics, FAMS',
  sdc: 'SDC Reg. No. 12345A',
  specialty: 'Orthodontics & Invisalign',
  experience: '18 years',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e0b1d733-1773751378555.png",
  alt: 'Female dentist in white clinical coat smiling professionally in modern dental clinic',
  bio: 'Internationally trained orthodontist with subspecialty in clear aligner therapy. Former visiting consultant at National University Hospital.',
  specialties: ['Invisalign Diamond Provider', 'Lingual Braces', 'Orthognathic Surgery']
},
{
  name: 'Dr. Rajan Krishnamurthy',
  credentials: 'BDS (NUS), MDS Oral Surgery, FAMS',
  sdc: 'SDC Reg. No. 23456B',
  specialty: 'Oral & Maxillofacial Surgery',
  experience: '22 years',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14961fddf-1767131273146.png",
  alt: 'Male dentist in surgical scrubs with confident professional expression in bright clinic',
  bio: 'Head of oral surgery with fellowship training from King\'s College London. Pioneer of minimally invasive wisdom tooth techniques in Singapore.',
  specialties: ['Wisdom Tooth Surgery', 'Bone Grafting', 'Facial Trauma']
},
{
  name: 'Dr. Sarah Chen Hui',
  credentials: 'BDS (NUS), MDS Prosthodontics',
  sdc: 'SDC Reg. No. 34567C',
  specialty: 'Prosthodontics & Implants',
  experience: '14 years',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14cfb63da-1766714584728.png",
  alt: 'Female Asian dentist in white coat holding dental model with professional smile',
  bio: 'Singapore\'s leading implantologist specialising in full-arch restorations and CEREC same-day crowns. ITI Fellow.',
  specialties: ['Dental Implants', 'CEREC Same-Day Crowns', 'Full-Arch Restoration']
},
{
  name: 'Dr. Wei Jian Lim',
  credentials: 'BDS (NUS), MClinDent Periodontics',
  sdc: 'SDC Reg. No. 45678D',
  specialty: 'Periodontics & Gum Health',
  experience: '12 years',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_194e533c3-1763301316823.png",
  alt: 'Male Asian doctor in white coat with stethoscope smiling in clinical setting',
  bio: 'Specialist in advanced gum disease treatment, laser periodontics, and dental implant maintenance. Trained at King\'s College London.',
  specialties: ['Gum Disease Treatment', 'Laser Periodontics', 'Implant Maintenance']
}];


export default function SpecialistsSection() {
  return (
    <section id="specialists" className="section-pad bg-secondary">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block reveal">
            Our Specialists
          </span>
          <h2 className="font-display text-display-lg text-foreground mb-4 reveal delay-100">
            Meet Our <span className="italic text-primary">Expert Team</span>
          </h2>
          <p className="text-muted-foreground font-medium leading-relaxed reveal delay-200">
            MOH-accredited specialists with international training and Singapore Dental Council registration. Over 80 years of collective expertise.
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {specialists?.map((specialist, index) =>
          <div
            key={specialist?.name}
            className={`reveal delay-${(index + 1) * 100} specialist-card group bg-card border border-border shadow-card hover:shadow-card-hover transition-all duration-500`}>

              {/* Photo */}
              <div className="relative h-64 sm:h-72 overflow-hidden rounded-t-3xl">
                <AppImage
                src={specialist?.image}
                alt={specialist?.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Hover content */}
                <div className="absolute inset-0 p-5 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="space-y-2">
                    {specialist?.specialties?.map((sp) =>
                  <div key={sp} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-light flex-shrink-0" />
                        <span className="text-white text-xs font-medium">{sp}</span>
                      </div>
                  )}
                  </div>
                </div>
                {/* Experience badge */}
                <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full">
                  <span className="text-white text-xs font-bold">{specialist?.experience}</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 sm:p-5 rounded-b-3xl">
                <div className="inline-block px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-semibold mb-3">
                  {specialist?.specialty}
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">{specialist?.name}</h3>
                <p className="text-xs text-muted-foreground font-medium mb-1">{specialist?.credentials}</p>
                <p className="text-xs text-muted-foreground/70 mb-3">{specialist?.sdc}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{specialist?.bio}</p>
              </div>
            </div>
          )}
        </div>

        {/* MOH Compliance Note */}
        <div className="mt-10 sm:mt-12 p-4 sm:p-5 bg-card border border-border rounded-2xl flex items-start gap-3 reveal delay-300">
          <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-foreground mb-0.5">MOH Licensed Dental Clinic · Licence No. SG-DC-2001-0847</p>
            <p className="text-xs text-muted-foreground">All dentists are registered with the Singapore Dental Council (SDC) and comply with MOH advertising guidelines. Results may vary between individuals.</p>
          </div>
        </div>
      </div>
    </section>);

}