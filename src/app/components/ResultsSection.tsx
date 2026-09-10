'use client';

import React, { useEffect, useRef } from 'react';

const accomplishments = [
  {
    role: 'Head of Marketing',
    company: 'Series B SaaS Company',
    result: 'Built our first ABM program from scratch. First campaign generated 14 qualified opportunities in 10 weeks.',
    placeholder: true,
  },
  {
    role: 'Founder / CEO',
    company: 'Early-Stage B2B Startup',
    result: 'Went from zero pipeline visibility to a functioning demand gen system in 6 weeks. Closed first enterprise deal within the cohort.',
    placeholder: true,
  },
  {
    role: 'VP Marketing',
    company: 'Mid-Market SaaS',
    result: 'Rebuilt our demand gen architecture. Pipeline from organic and content channels grew 3x within one quarter.',
    placeholder: true,
  },
  {
    role: 'Marketing Director',
    company: 'B2B Services Firm',
    result: 'Finally got sales and marketing aligned around account motion. First joint ABM campaign exceeded pipeline target by 40%.',
    placeholder: true,
  },
];

export default function ResultsSection() {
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els?.forEach((el) => {
      el?.classList?.add('hidden-init');
      observer?.observe(el);
    });
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="results" ref={sectionRef} className="relative py-20 lg:py-28 bg-secondary overflow-hidden">
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 reveal-el reveal-on-scroll">
          <div>
            <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 block">07 — Results</span>
            <h2 className="text-section-xl font-800 text-foreground tracking-tight">
              What happens{' '}
              <span className="text-gradient-primary">after the program</span>
            </h2>
          </div>
          <div className="glass-panel rounded-xl px-4 py-3 text-xs text-muted-foreground font-mono max-w-xs text-right shrink-0">
            ⚠ Placeholder outcomes — real verified results will replace these
          </div>
        </div>

        {/* Accomplishment Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {accomplishments?.map((item, i) => (
            <div
              key={i}
              className="reveal-el reveal-on-scroll accomplishment-card rounded-3xl p-7 flex flex-col gap-4 card-hover-shine"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {item?.placeholder && (
                <span className="text-[10px] font-mono text-muted-foreground/60 uppercase tracking-widest bg-muted/40 px-2 py-0.5 rounded w-fit">
                  Placeholder — pending verification
                </span>
              )}

              {/* Quote */}
              <div className="flex-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-primary/30 mb-3">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                </svg>
                <p className="text-foreground text-sm leading-relaxed font-light italic">
                  &quot;{item?.result}&quot;
                </p>
              </div>

              {/* Attribution */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                  <span className="text-primary text-xs font-bold">{item?.role?.[0]}</span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">{item?.role}</div>
                  <div className="text-xs text-muted-foreground">{item?.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logos placeholder */}
        <div className="glass-panel rounded-2xl p-6 reveal-el reveal-on-scroll">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-6 text-center">
            Company logos — pending permission from alumni
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {Array.from({ length: 6 })?.map((_, i) => (
              <div
                key={i}
                className="h-8 rounded-lg bg-muted/40 border border-border"
                style={{ width: `${80 + (i % 3) * 20}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}