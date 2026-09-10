'use client';

import React, { useEffect, useRef } from 'react';

const stats = [
  { value: '20+', label: 'Years running B2B growth programs' },
  { value: 'Dozens', label: 'of real B2B companies served' },
  { value: 'Global', label: 'India · US · UK · Beyond' },
  { value: '0→', label: 'Built from zero, not from academia' },
];

const expertise = [
  'ABM', 'Demand Gen', 'GTM Strategy', 'SEO', 'Paid Media',
  'Content Marketing', 'Marketing Automation', 'RevOps',
  'Outbound', 'CRO', 'AI-Led Workflows',
];

export default function CredibilitySection() {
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
    <section id="about" ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 30% 60%, rgba(212,98,42,0.07) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="reveal-el reveal-on-scroll">
              <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 block">06 — Operator Credibility</span>
              <h2 className="text-section-xl font-800 text-foreground tracking-tight mb-6">
                Built by someone still{' '}
                <span className="text-gradient-primary">doing the work</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed font-light mb-4">
                Revv Academy was built by the operator behind RevvGrowth, a B2B growth consultancy that has run ABM, demand gen, GTM strategy, SEO, paid, content, marketing automation, RevOps, outbound, CRO, and AI-led marketing workflows for startups and enterprise B2B companies globally.
              </p>
              <p className="text-muted-foreground leading-relaxed font-light mb-4">
                The curriculum isn&apos;t academic. It&apos;s the actual sequence of decisions and systems used to build pipeline across dozens of different companies, with different budgets, different sales cycles, different markets, and different levels of internal chaos.
              </p>
              <p className="text-foreground font-medium leading-relaxed">
                That experience produces a different kind of teacher. One who knows what the textbook says and also knows when the textbook is wrong.
              </p>
            </div>

            {/* Founder story */}
            <div className="glass-panel-warm rounded-2xl p-6 reveal-el reveal-on-scroll">
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                &quot;The founder&apos;s story is worth knowing, not because it&apos;s inspirational, but because it explains how this material was learned: not in business school, not from other people&apos;s frameworks, but through running a consulting business from zero after being fired, accumulating significant debt, rebuilding from scratch, repaying everything, and going on to build programs that worked for clients across India, the US, the UK, and beyond.&quot;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">RA</span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Revv Academy Founder</div>
                  <div className="text-xs text-muted-foreground">Operator behind RevvGrowth</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 reveal-el reveal-on-scroll">
              {stats?.map((stat, i) => (
                <div
                  key={stat?.label}
                  className="glass-panel rounded-2xl p-6 card-hover-shine"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="text-3xl font-800 text-primary tracking-tight mb-1">{stat?.value}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{stat?.label}</div>
                </div>
              ))}
            </div>

            {/* Expertise tags */}
            <div className="glass-panel rounded-2xl p-6 reveal-el reveal-on-scroll">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
                Disciplines covered in curriculum
              </p>
              <div className="flex flex-wrap gap-2">
                {expertise?.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-medium text-foreground bg-muted rounded-full border border-border hover:border-primary/40 hover:text-primary transition-colors duration-200 cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* RevvGrowth bridge */}
            <div className="glass-panel rounded-2xl p-6 flex items-center gap-4 reveal-el reveal-on-scroll">
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">Part of the RevvGrowth ecosystem</div>
                <div className="text-xs text-muted-foreground mt-0.5">B2B growth consultancy · Active client work informs every curriculum update</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}