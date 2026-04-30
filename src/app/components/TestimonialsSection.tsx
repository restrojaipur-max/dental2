import React from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  name: 'Priya Nair',
  role: 'Marketing Manager, Raffles Place',
  rating: 5,
  text: 'Dr. Tan transformed my smile with Invisalign in just 14 months. The whole process was seamless — teledentistry check-ins saved me so many trips to the clinic. Absolutely life-changing.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16bf74f91-1763296713817.png",
  alt: 'Professional Indian woman smiling confidently with straight teeth after Invisalign treatment',
  highlight: 'Invisalign · 14 months',
  featured: true
},
{
  name: 'Jonathan Teo',
  role: 'Engineer, Woodlands',
  rating: 5,
  text: 'Had a cracked molar on a Thursday. They fitted me in the same day, did a 3D scan, milled a CEREC crown right there in the clinic. By 3pm I walked out with a permanent crown. Incredible.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b098e69e-1763296097727.png",
  alt: 'Young Chinese Singaporean man smiling in casual office attire',
  highlight: 'Same-Day Crown',
  featured: false
},
{
  name: 'Fatimah binte Yusof',
  role: 'Teacher, Tampines',
  rating: 5,
  text: 'My whole family has been coming here since 2008. The doctors know our dental histories by heart. My kids love Dr. Sarah — she is so patient and gentle. True continuity of care.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f2d969d9-1772546065138.png",
  alt: 'Malay Singaporean woman in hijab smiling warmly',
  highlight: 'Family Patient · 17 years',
  featured: false
},
{
  name: 'David Lim Boon Kiat',
  role: 'Retiree, Bukit Timah',
  rating: 5,
  text: 'The CBCT scan picked up a bone issue that my previous clinic missed for years. Dr. Rajan explained everything clearly and the implant surgery was completely pain-free. Exceptional care.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1480bcd00-1773192486801.png",
  alt: 'Older Chinese Singaporean man smiling with healthy teeth after dental implant',
  highlight: 'Dental Implant',
  featured: false
},
{
  name: 'Sharmini Ramasamy',
  role: 'Lawyer, Jurong East',
  rating: 5,
  text: 'Used the teledentistry service at 11pm when I had severe tooth pain. Got a prescription within 30 minutes and a priority appointment next morning. This is what modern healthcare should look like.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_134f328e7-1763295186862.png",
  alt: 'Indian Singaporean professional woman smiling confidently',
  highlight: 'Teledentistry · Emergency',
  featured: false
}];


function StarRating({ rating }: {rating: number;}) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) =>
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-gold' : 'text-border'}`}
        fill="currentColor"
        viewBox="0 0 24 24">

          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )}
    </div>);

}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-pad bg-secondary">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block reveal">
            Patient Stories
          </span>
          <h2 className="font-display text-display-lg text-foreground mb-4 reveal delay-100">
            Real People.{' '}
            <span className="italic text-primary">Real Smiles.</span>
          </h2>
          <p className="text-muted-foreground font-medium leading-relaxed reveal delay-200">
            Over 2,847 verified Google reviews. Here&apos;s what our patients say about their experience at Universal Dental Surgery.
          </p>
          {/* Google Rating */}
          <div className="inline-flex items-center gap-3 mt-6 bg-card border border-border rounded-2xl px-4 sm:px-6 py-3 shadow-card reveal delay-300">
            <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <div className="flex items-center gap-2">
              <div className="flex text-gold text-sm">★★★★★</div>
              <span className="font-bold text-foreground">4.9</span>
              <span className="text-muted-foreground text-sm">(2,847 reviews)</span>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Featured large testimonial */}
          <div className="reveal sm:col-span-2 lg:col-span-1 lg:row-span-2 bg-teal-gradient rounded-4xl p-6 sm:p-8 flex flex-col justify-between min-h-[300px] sm:min-h-[360px]">
            <div>
              <StarRating rating={5} />
              <p className="text-white text-base sm:text-lg font-medium leading-relaxed mt-5 sm:mt-6 italic">
                &ldquo;{testimonials[0].text}&rdquo;
              </p>
            </div>
            <div>
              <div className="inline-block bg-white/20 text-teal-light text-xs font-bold px-3 py-1 rounded-full mb-4">
                {testimonials[0].highlight}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 flex-shrink-0">
                  <AppImage
                    src={testimonials[0].image}
                    alt={testimonials[0].alt}
                    width={48}
                    height={48}
                    className="object-cover w-full h-full" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{testimonials[0].name}</div>
                  <div className="text-white/70 text-xs">{testimonials[0].role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Regular testimonials */}
          {testimonials.slice(1).map((testimonial, index) =>
          <div
            key={testimonial.name}
            className={`reveal delay-${(index + 1) * 100} bg-card border border-border rounded-4xl p-5 sm:p-6 flex flex-col justify-between shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300`}>
              <div>
                <StarRating rating={testimonial.rating} />
                <p className="text-foreground font-medium leading-relaxed mt-4 text-sm">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>
              <div className="mt-5 sm:mt-6">
                <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {testimonial.highlight}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-border flex-shrink-0">
                    <AppImage
                    src={testimonial.image}
                    alt={testimonial.alt}
                    width={40}
                    height={40}
                    className="object-cover w-full h-full" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                    <div className="text-muted-foreground text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}