import React from 'react';
import AppImage from '@/components/ui/AppImage';

const features = [
{
  title: 'Video Consultation',
  description: 'Face-to-face dental consultation via secure video call. Discuss symptoms, review X-rays, and get a diagnosis from home.',
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>

},
{
  title: 'Digital Prescriptions',
  description: 'Receive e-prescriptions and referral letters directly to your phone. Collect from any pharmacy island-wide.',
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>

},
{
  title: 'Post-Treatment Follow-Up',
  description: 'Check-ins after surgery or treatment without leaving home. Monitor healing progress via photo submission.',
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>

},
{
  title: 'Urgent Dental Advice',
  description: 'Dental emergency? Get immediate guidance from our on-call dentist 24/7. We triage and arrange priority appointments.',
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>

}];


export default function TeledentistrySection() {
  return (
    <section id="teledentistry" className="section-pad bg-secondary overflow-hidden">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Visual mockup */}
          <div className="relative order-2 lg:order-1 reveal-scale">
            {/* Phone mockup */}
            <div className="relative mx-auto max-w-[260px] sm:max-w-xs">
              <div className="relative bg-charcoal rounded-[3rem] p-3 shadow-[0_40px_80px_-20px_rgba(28,43,58,0.5)]">
                {/* Screen */}
                <div className="bg-secondary rounded-[2.5rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="bg-primary px-5 sm:px-6 pt-4 pb-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white text-xs font-bold">Universal Dental Surgery</span>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-white/80 text-xs">Live</span>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-white/70 text-xs">Teledentistry Session</p>
                      <p className="text-white font-bold text-sm mt-0.5">Dr. Mei Ling Tan</p>
                    </div>
                    {/* Video call area */}
                    <div className="mt-4 rounded-2xl overflow-hidden h-32 sm:h-36 relative">
                      <AppImage
                        src="https://img.rocket.new/generatedImages/rocket_gen_img_192f25304-1767786255269.png"
                        alt="Female dentist on video call teledentistry consultation smiling professionally"
                        fill
                        className="object-cover"
                        sizes="280px" />

                      <div className="absolute inset-0 bg-primary/20" />
                      {/* Timer */}
                      <div className="absolute bottom-2 right-2 bg-black/50 px-2 py-0.5 rounded-lg">
                        <span className="text-white text-xs font-mono">12:34</span>
                      </div>
                    </div>
                  </div>

                  {/* Chat area */}
                  <div className="bg-background p-3 sm:p-4 space-y-3">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                        <span className="text-white text-xs">D</span>
                      </div>
                      <div className="bg-card rounded-2xl rounded-tl-none px-3 py-2 max-w-[180px]">
                        <p className="text-xs text-foreground">Your X-ray looks good. The sensitivity is likely from enamel wear. I&apos;ll prescribe a desensitising toothpaste.</p>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-primary rounded-2xl rounded-tr-none px-3 py-2 max-w-[160px]">
                        <p className="text-xs text-white">Thank you! Can I also book a cleaning?</p>
                      </div>
                    </div>
                    {/* Input bar */}
                    <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2 border border-border">
                      <span className="text-xs text-muted-foreground flex-1">Type a message...</span>
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -right-4 sm:-right-8 top-16 glass rounded-2xl px-3 sm:px-4 py-2 sm:py-3 shadow-card animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-foreground text-xs font-bold">Available 24/7</span>
                </div>
              </div>

              {/* Floating rating badge */}
              <div className="absolute -left-4 sm:-left-10 bottom-20 glass rounded-2xl px-3 sm:px-4 py-2 sm:py-3 shadow-card animate-float-delayed">
                <div className="flex items-center gap-2">
                  <div className="flex text-gold text-sm">★★★★★</div>
                  <span className="text-foreground text-xs font-bold">4.9/5</span>
                </div>
                <p className="text-muted-foreground text-xs mt-0.5">2,847 reviews</p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block reveal">
              Teledentistry
            </span>
            <h2 className="font-display text-display-lg text-foreground mb-5 sm:mb-6 reveal delay-100">
              Dental Care{' '}
              <span className="italic text-primary">From Anywhere</span>
            </h2>
            <p className="text-muted-foreground font-medium leading-relaxed mb-7 sm:mb-8 reveal delay-200">
              Singapore&apos;s first dental clinic with fully integrated teledentistry. Consult our specialists via secure video call, day or night, from the comfort of your home.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {features?.map((feature, index) =>
              <div
                key={feature?.title}
                className={`reveal delay-${(index + 1) * 100} flex items-start gap-3 sm:gap-4 p-4 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 group`}>

                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {feature?.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">{feature?.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{feature?.description}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 sm:mt-8 reveal delay-500">
              <a href="#booking" className="btn-primary inline-flex items-center gap-2 touch-manipulation">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Start a Tele-Consult
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>);

}