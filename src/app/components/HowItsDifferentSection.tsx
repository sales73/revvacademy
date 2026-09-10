'use client';

import React, { useEffect, useRef } from 'react';

const comparisons = [
  {
    label: 'Free Communities',
    description: 'Good for quick tactical answers from experienced practitioners. Useful when you have a specific problem.',
    verdict: 'Has a place',
    color: 'text-muted-foreground',
    bg: 'bg-muted/30',
  },
  {
    label: 'Certifications',
    description: 'Teach you the vocabulary of ABM or demand gen. Give you a badge when you pass.',
    verdict: 'Has a place',
    color: 'text-muted-foreground',
    bg: 'bg-muted/30',
  },
  {
    label: 'Revv Academy',
    description: 'Teaches the sequence. How decisions get made before tactics are chosen. What a functioning demand gen system looks like from the inside.',
    verdict: 'The operating layer',
    color: 'text-primary',
    bg: 'program-card-featured',
    featured: true,
  },
];

export default function HowItsDifferentSection() {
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
    <section id="different" ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      {/* Floating icons - very low opacity */}
      <div className="absolute top-[20%] right-[5%] animate-float-2 opacity-[0.04] pointer-events-none">
        <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-accent">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
      </div>
      <div className="absolute bottom-[30%] left-[3%] animate-float-3 opacity-[0.04] pointer-events-none">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-primary">
          <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" /><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 reveal-el reveal-on-scroll">
          <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 block">04 — How It&apos;s Different</span>
          <h2 className="text-section-xl font-800 text-foreground tracking-tight mb-6">
            What this is, and what it isn&apos;t
          </h2>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Both communities and certifications have a place. What neither does is teach you the sequence.
          </p>
        </div>

        {/* Comparison grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {comparisons?.map((item, i) => (
            <div
              key={item?.label}
              className={`reveal-el reveal-on-scroll rounded-3xl p-7 card-hover-shine flex flex-col gap-4 ${
                item?.featured ? 'program-card-featured' : 'glass-panel'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {item?.featured && (
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                  This is us
                </span>
              )}
              <h3 className={`text-xl font-700 ${item?.featured ? 'text-foreground' : 'text-muted-foreground'}`}>
                {item?.label}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{item?.description}</p>
              <div className="flex items-center gap-2 pt-4 border-t border-border">
                <div className={`w-2 h-2 rounded-full ${item?.featured ? 'bg-primary' : 'bg-muted-foreground/40'}`} />
                <span className={`text-xs font-medium ${item?.color}`}>{item?.verdict}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Deep copy block */}
        <div className="glass-panel rounded-3xl p-8 lg:p-12 reveal-el reveal-on-scroll">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <div>
              <h3 className="text-2xl font-700 text-foreground mb-4 tracking-tight">
                Built from 20+ years of doing the work
              </h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                The curriculum was developed from running B2B growth programs across ABM, demand gen, GTM, SEO, paid, content, marketing automation, RevOps, outbound, CRO, and AI-led workflows. Not from research. Not from other people&apos;s frameworks. From doing the work, making the decisions, and living with the results.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 content-start">
              {['ABM', 'Demand Gen', 'GTM Strategy', 'SEO', 'Paid', 'Content', 'Marketing Automation', 'RevOps', 'Outbound', 'CRO', 'AI-Led Workflows']?.map((tag) => (
                <span key={tag} className="px-3 py-1.5 text-xs font-medium text-foreground bg-muted rounded-full border border-border hover:border-primary/40 hover:text-primary transition-colors duration-200 cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}