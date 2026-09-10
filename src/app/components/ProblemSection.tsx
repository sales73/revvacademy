'use client';

import React, { useEffect, useRef } from 'react';

export default function ProblemSection() {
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
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );
    els?.forEach((el) => {
      el?.classList?.add('hidden-init');
      observer?.observe(el);
    });
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="problem" ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="section-divider mb-0" />

      {/* Background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,98,42,0.3), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left: Label + Number */}
          <div className="lg:col-span-4 reveal-el reveal-on-scroll">
            <div className="sticky top-24">
              <span className="text-xs font-mono text-primary uppercase tracking-widest mb-6 block">02 — The Real Problem</span>
              <div
                className="text-[clamp(5rem,12vw,9rem)] font-800 leading-none tracking-tighter"
                style={{
                  background: 'linear-gradient(180deg, rgba(212,98,42,0.15) 0%, transparent 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                02
              </div>
              <div className="w-12 h-px bg-primary mt-4 mb-6" />
              <p className="text-sm text-muted-foreground font-mono">
                The operating layer most education ignores.
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <h2 className="text-section-xl font-800 text-foreground tracking-tight reveal-el reveal-on-scroll">
              The gap isn&apos;t knowledge.{' '}
              <span className="text-gradient-primary">It&apos;s the operating sequence.</span>
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p className="reveal-el reveal-on-scroll">
                Most B2B marketers know roughly what they&apos;re supposed to do. They&apos;ve read the playbooks, done the certifications, followed the right people on LinkedIn.
              </p>

              <p className="reveal-el reveal-on-scroll">
                The problem is they&apos;ve never seen the decisions that happen before the tactics. Who decided to go after mid-market instead of SMB, and how? What made them choose ABM over inbound for this quarter? When the pipeline number changed, what got cut and why? How do you actually build a campaign brief your sales team will use?
              </p>

              {/* Highlighted block */}
              <div className="glass-panel-warm rounded-2xl p-6 lg:p-8 reveal-el reveal-on-scroll">
                <p className="text-foreground font-medium text-base leading-relaxed">
                  That&apos;s the operating layer. And almost no marketing education touches it, because it&apos;s hard to package and it doesn&apos;t fit inside a course module.
                </p>
              </div>

              <p className="text-foreground font-semibold text-xl reveal-el reveal-on-scroll">
                That&apos;s the only thing we teach.
              </p>
            </div>

            {/* Question cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 reveal-el reveal-on-scroll">
              {[
                'Who decided to go after mid-market instead of SMB — and how?',
                'What made them choose ABM over inbound this quarter?',
                'When the pipeline number changed, what got cut and why?',
                'How do you build a campaign brief your sales team will actually use?',
              ]?.map((q, i) => (
                <div key={i} className="glass-panel rounded-xl p-4 flex items-start gap-3 card-hover-shine">
                  <span className="text-primary font-mono text-xs mt-0.5 shrink-0">Q{i + 1}</span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}