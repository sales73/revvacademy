'use client';

import React, { useEffect, useRef } from 'react';

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef?.current?.querySelectorAll('.reveal-el');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('hidden-init');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    els?.forEach((el) => {
      el?.classList?.add('hidden-init');
      observer?.observe(el);
    });
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="matcher" ref={sectionRef} className="relative py-20 lg:py-28 bg-secondary overflow-hidden">
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-40" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(212,98,42,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Block 1: Matcher */}
          <div className="glass-panel rounded-4xl p-8 lg:p-10 flex flex-col gap-6 card-hover-shine reveal-el reveal-on-scroll">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-800 text-foreground tracking-tight mb-3">
                Not sure which program fits?
              </h3>
              <p className="text-muted-foreground font-light leading-relaxed text-sm">
                Answer five questions about your role, company stage, and the gap you&apos;re trying to close. We&apos;ll match you to the right program or tell you honestly if nothing fits right now.
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-primary-foreground bg-primary hover:bg-accent transition-all duration-300 hover:scale-105 active:scale-95 w-full"
              style={{ boxShadow: '0 8px 24px rgba(212,98,42,0.3)' }}
            >
              Get matched to the right program
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Block 2: Apply */}
          <div className="program-card-featured rounded-4xl p-8 lg:p-10 flex flex-col gap-6 card-hover-shine reveal-el reveal-on-scroll">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-800 text-foreground tracking-tight mb-3">
                Ready to apply?
              </h3>
              <p className="text-muted-foreground font-light leading-relaxed text-sm">
                All programs require a short application — not to be exclusive, but to make sure every cohort is worth your time. The people in the room matter as much as the curriculum.
              </p>
            </div>
            <a
              href="#programs"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-foreground glass-panel hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 w-full border border-primary/30"
            >
              See all programs and apply
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom reassurance */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 reveal-el reveal-on-scroll">
          {[
            { icon: '🎯', text: 'Cohort-based, not self-paced' },
            { icon: '👥', text: 'Small groups only' },
            { icon: '🌍', text: 'India · US · UK · Global' },
            { icon: '⚡', text: 'Built by active operators' },
          ]?.map((item) => (
            <div key={item?.text} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{item?.icon}</span>
              <span>{item?.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}