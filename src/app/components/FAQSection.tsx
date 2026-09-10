'use client';

import React, { useState, useEffect, useRef } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Who is Revv Academy for?",
    answer: "Marketing leaders, practitioners, and founders at B2B companies from early stage through mid-market who are accountable for pipeline and want to learn how the system behind it actually gets built and run. It's also relevant for consultants and agency owners who want operating frameworks they've seen tested in real companies.",
  },
  {
    question: "What makes this different from a course platform or certification?",
    answer: "Certifications teach vocabulary. Course platforms teach concepts. Revv Academy teaches the operating sequence: the decisions that happen before the tactics are chosen, in the order they actually get made inside a functioning B2B company. The format is cohort-based and live, which means you're applying the curriculum to your actual work, not watching recorded video.",
  },
  {
    question: "What format are the programs?",
    answer: "Cohort-based, live, small groups. Each cohort has a structured curriculum, live sessions, and time for real work review. This isn't self-paced video content.",
  },
  {
    question: "How long are the programs?",
    answer: "Cohorts run between 4 and 8 weeks depending on the program. Team workshops are custom-designed.",
  },
  {
    question: "Do I need to apply?",
    answer: "Yes. All cohort programs require a short application. The reason is straightforward: the people in the cohort are part of the learning. A group of practitioners at roughly similar stages dealing with similar constraints produces better learning than an open enrollment group with wildly different contexts.",
  },
  {
    question: "Is this relevant for a company outside India?",
    answer: "Yes. The programs are run in English and are structured for B2B companies across India, the US, the UK, and other English-speaking markets. The operating principles behind pipeline don't change by geography, though the GTM for Founders program does cover market-specific considerations where relevant.",
  },
  {
    question: "I've done courses before and never applied what I learned. Why would this be different?",
    answer: "Because the format is different. Cohort programs are live, structured, and built around your actual work. You're not watching modules. You're bringing your real campaigns, your real pipeline gaps, and your real constraints into the room. The accountability is built in.",
  },
  {
    question: "Is this relevant if my company is early-stage and I don't have a full team yet?",
    answer: "Yes, particularly the Demand Generation and GTM for Founders programs. Several of the most useful things to learn at early stage are the decisions you shouldn't be making yet, and the order in which to build. The curriculum reflects that.",
  },
  {
    question: "How is this different from hiring a fractional CMO or an agency?",
    answer: "A fractional CMO or agency does the work for you. That's useful, but the knowledge leaves when the engagement ends. This builds the internal capability, so you're not starting from zero the next time your agency churns or your marketing lead resigns.",
  },
  {
    question: "How do I know this curriculum is current and not based on outdated tactics?",
    answer: "The curriculum is built from active consulting work, not from a course designed once and updated occasionally. The founder and instructors run these programs inside real companies today. When the market shifts, the curriculum reflects it.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => {
      el.classList.add('hidden-init');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 20%, rgba(212,98,42,0.05) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-16 reveal-el reveal-on-scroll">
          <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 block">08 — FAQ</span>
          <h2 className="text-section-xl font-800 text-foreground tracking-tight mb-4">
            Common questions{' '}
            <span className="text-gradient-primary">before applying</span>
          </h2>
          <p className="text-muted-foreground font-light">
            If something isn&apos;t answered here, the program matcher will help.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="reveal-el reveal-on-scroll glass-panel rounded-2xl overflow-hidden"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-white/5 transition-colors duration-200 min-h-[64px]"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm lg:text-base font-semibold text-foreground leading-snug pr-4">
                  {faq.question}
                </span>
                <div
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === i ? 'bg-primary rotate-45' : 'bg-muted'
                  }`}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
              </button>

              {openIndex === i && (
                <div className="accordion-content px-6 pb-6">
                  <div className="h-px bg-border mb-4" />
                  <p className="text-sm text-muted-foreground leading-relaxed font-light">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}