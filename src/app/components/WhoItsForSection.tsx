'use client';

import React, { useEffect, useRef } from 'react';

const included = [
  'You own a pipeline number and can\'t fully explain why it moves or doesn\'t.',
  'You\'re a founder running marketing yourself for the next 6–12 months and can\'t afford to learn by trial and error on a live number.',
  'You\'re a marketing leader who learned the craft from content and certifications, never from sitting inside a functioning system.',
  'You manage a marketing team that runs activity but struggles to connect it to pipeline.',
  'You\'re a consultant or agency owner who wants to teach clients systems, not just execute tasks.',
];

export default function WhoItsForSection() {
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els?.forEach((el) => {
      el?.classList?.add('hidden-init');
      observer?.observe(el);
    });
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="who" ref={sectionRef} className="relative py-20 lg:py-28 bg-secondary overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-50" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(212,98,42,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 reveal-el reveal-on-scroll">
          <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 block">03 — Who This Is For</span>
          <h2 className="text-section-xl font-800 text-foreground tracking-tight">
            You&apos;re probably in the{' '}
            <span className="text-gradient-primary">right place</span> if:
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Included list */}
          <div className="space-y-4">
            {included?.map((item, i) => (
              <div
                key={i}
                className="reveal-el reveal-on-scroll flex items-start gap-4 glass-panel rounded-2xl p-5 card-hover-shine"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="shrink-0 w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <p className="text-foreground text-sm lg:text-base leading-relaxed font-light">{item}</p>
              </div>
            ))}
          </div>

          {/* Right column: stat + exclusion */}
          <div className="flex flex-col gap-6 justify-between">
            {/* Stat block */}
            <div className="glass-panel-warm rounded-3xl p-8 reveal-el reveal-on-scroll">
              <div className="text-5xl font-800 text-primary tracking-tight mb-2">Dozens</div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                of real B2B companies across different budgets, sales cycles, markets, and levels of internal chaos — that&apos;s where this curriculum was tested.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['India', 'United States', 'United Kingdom', 'Global']?.map((geo) => (
                  <span key={geo} className="px-3 py-1 text-xs font-medium text-primary border border-primary/30 rounded-full">
                    {geo}
                  </span>
                ))}
              </div>
            </div>

            {/* Exclusion block */}
            <div className="reveal-el reveal-on-scroll">
              <div className="exclusion-block rounded-2xl p-6">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
                  Not the right fit
                </p>
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  You&apos;re probably not in the right place if you&apos;re looking for a credential to put on your LinkedIn, you want recorded video you&apos;ll watch at 1.5x speed and never apply, or you need someone to execute your marketing for you. We don&apos;t do any of those.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}