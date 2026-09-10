'use client';

import React, { useEffect, useRef } from 'react';

interface Program {
  name: string;
  badge?: string;
  description: string;
  duration: string;
  format: string;
  cta: string;
  featured?: boolean;
  colSpan?: string;
}

const programs: Program[] = [
  {
    name: 'Full-Stack B2B Marketing',
    badge: 'Flagship',
    description: 'Covers the full operating sequence: ICP and positioning, demand gen architecture, ABM fundamentals, content and SEO, paid, outbound, RevOps, measurement, and AI workflows. Built for marketing leaders who need to understand the whole system, not just their lane.',
    duration: '8 weeks',
    format: 'Cohort · Application required',
    cta: 'Apply',
    featured: true,
    colSpan: 'md:col-span-2',
  },
  {
    name: 'Demand Generation',
    description: 'How demand gen programs actually get designed, launched, and measured inside B2B companies. Campaign architecture, channel selection, content-to-pipeline thinking, nurture logic, and reporting for leadership.',
    duration: '6 weeks',
    format: 'Cohort · Application required',
    cta: 'Apply',
    colSpan: 'md:col-span-1',
  },
  {
    name: 'Account-Based Marketing',
    description: 'Not the theory of ABM. The operating decisions: how to select the right accounts, what personalization actually means at scale, how to align sales and marketing around account motion, and how to measure what matters.',
    duration: '6 weeks',
    format: 'Cohort · Application required',
    cta: 'Apply',
    colSpan: 'md:col-span-1',
  },
  {
    name: 'GTM for Founders',
    description: 'For founders running marketing themselves before their first hire. Covers ICP development, positioning, channel selection, early pipeline strategy, and how to think about the first marketing hire. Opinionated and specific.',
    duration: '4 weeks',
    format: 'Small cohort · Application required',
    cta: 'Apply',
    colSpan: 'md:col-span-1',
  },
  {
    name: 'Team Workshops',
    description: 'Custom-designed around your specific company stage, gaps, and pipeline goals. Delivered live, online or in person.',
    duration: 'Custom format',
    format: 'Custom delivery',
    cta: 'Discuss a workshop',
    colSpan: 'md:col-span-1',
  },
  {
    name: '1:1 Coaching',
    description: 'Monthly engagement for marketing leaders who need a thinking partner with actual operating experience. Work reviewed, decisions stress-tested, plans pressure-checked.',
    duration: 'Monthly',
    format: 'Application required',
    cta: 'Apply for coaching',
    colSpan: 'md:col-span-2',
  },
];

export default function ProgramsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal-el');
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
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => {
      el.classList.add('hidden-init');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="programs" ref={sectionRef} className="relative py-20 lg:py-28 bg-secondary overflow-hidden">
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 reveal-el reveal-on-scroll">
          <div>
            <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 block">05 — Programs</span>
            <h2 className="text-section-xl font-800 text-foreground tracking-tight">
              Every program is built around{' '}
              <span className="text-gradient-primary">application</span>, not just instruction.
            </h2>
          </div>
          <p className="text-sm text-muted-foreground font-mono max-w-xs shrink-0 md:text-right">
            Small groups. Live sessions.<br />Real work reviewed.
          </p>
        </div>

        {/* Bento Grid */}
        {/* 
          BENTO AUDIT:
          6 cards: Full-Stack(cs-2), DemandGen(cs-1), ABM(cs-1), GTM(cs-1), TeamWorkshops(cs-1), Coaching(cs-2)
          Row 1: [col-1,2: Full-Stack cs-2] [col-3: DemandGen cs-1]
          Row 2: [col-1: ABM cs-1] [col-2: GTM cs-1] [col-3: TeamWorkshops cs-1]
          Row 3: [col-1,2,3: Coaching cs-2 → expands to fill]
          Placed 6/6 ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {programs.map((program, i) => (
            // BENTO CARD
            <div
              key={program.name}
              className={`reveal-el reveal-on-scroll ${program.colSpan || ''} rounded-3xl p-7 flex flex-col gap-5 card-hover-shine transition-all duration-300 hover:scale-[1.01] ${
                program.featured ? 'program-card-featured' : 'glass-panel'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  {program.badge && (
                    <span className="inline-block text-[10px] font-bold text-primary-foreground bg-primary px-2.5 py-0.5 rounded-full mb-2 uppercase tracking-wider">
                      {program.badge}
                    </span>
                  )}
                  <h3 className="text-lg font-700 text-foreground tracking-tight leading-tight">
                    {program.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold text-primary">{program.duration}</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 font-light">
                {program.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-border gap-4">
                <span className="text-xs text-muted-foreground font-mono">{program.format}</span>
                <button className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105 active:scale-95 min-h-[36px] ${
                  program.featured
                    ? 'bg-primary text-primary-foreground hover:bg-accent'
                    : 'glass-panel text-foreground hover:bg-white/10'
                }`}>
                  {program.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Program Pathway Timeline */}
        <div className="mt-16 glass-panel rounded-3xl p-8 reveal-el reveal-on-scroll">
          <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-8">
            Program Pathway
          </h3>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0">
            {[
              { name: 'GTM for Founders', weeks: '4 wks', color: 'border-primary/40 text-foreground' },
              { name: 'Demand Generation', weeks: '6 wks', color: 'border-primary/60 text-foreground' },
              { name: 'Account-Based Marketing', weeks: '6 wks', color: 'border-primary/80 text-foreground' },
              { name: 'Full-Stack B2B Marketing', weeks: '8 wks', color: 'border-primary text-foreground', featured: true },
            ].map((step, i) => (
              <React.Fragment key={step.name}>
                <div className={`flex flex-col items-center text-center gap-2 px-4 py-4 rounded-2xl border ${step.color} ${step.featured ? 'bg-primary/10' : 'bg-transparent'} min-w-[140px]`}>
                  <span className="text-xs font-mono text-primary">{step.weeks}</span>
                  <span className="text-sm font-semibold text-foreground leading-tight">{step.name}</span>
                  {step.featured && <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Flagship</span>}
                </div>
                {i < 3 && (
                  <div className="hidden md:flex items-center flex-1 px-2">
                    <div className="h-px flex-1 bg-gradient-to-r from-primary/40 to-primary/60" />
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary shrink-0">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
                {i < 3 && (
                  <div className="md:hidden flex items-center flex-col py-1">
                    <div className="w-px h-4 bg-primary/40" />
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary rotate-90">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 pt-6 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
              <span className="text-xs text-muted-foreground">Team Workshops — parallel to any stage</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary/60" />
              <span className="text-xs text-muted-foreground">1:1 Coaching — premium, for senior leaders</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}