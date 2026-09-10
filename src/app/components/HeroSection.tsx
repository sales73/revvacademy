'use client';

import React, { useEffect, useRef } from 'react';

export default function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (scrolled > window.innerHeight) return;
      if (textRef?.current) {
        textRef.current.style.transform = `translate3d(0, ${scrolled * 0.12}px, 0)`;
        textRef.current.style.opacity = String(Math.max(0, 1 - scrolled / (window.innerHeight * 0.85)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
    >
      {/* Light background with subtle grid */}
      <div className="absolute inset-0 hero-bg-grid opacity-60 pointer-events-none" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Gradient orbs - light theme */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,59,255,0.12) 0%, rgba(78,27,182,0.06) 50%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute bottom-[-5%] left-[-5%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(78,27,182,0.1) 0%, rgba(217,79,213,0.06) 50%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
      <div
        className="absolute top-[40%] left-[30%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(236,191,191,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Main content */}
      <div ref={textRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">

        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2.5 mb-10 px-4 py-2 rounded-full border border-border bg-white/80 backdrop-blur-sm shadow-sm">
          <span
            className="w-2 h-2 rounded-full animate-pulse-glow"
            style={{ background: 'linear-gradient(-45deg, #FF3BFF, #4E1BB6)' }}
          />
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest font-medium">
            B2B Marketing Training Built by Operators
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-hero-xl text-foreground max-w-5xl mb-8 leading-[1.05] tracking-tight">
          <span className="block mb-2 text-foreground">
            B2B marketing has no shortage of advice.
          </span>
          <span className="block">
            It has a shortage of people who&apos;ve{' '}
            <span
              className="inline-block"
              style={{
                background: 'linear-gradient(-45deg, #FF3BFF, #ECBFBF, #4E1BB6, #D94FD5)',
                backgroundSize: '300% 300%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradient-shift 6s ease infinite',
              }}
            >
              actually run the system.
            </span>
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg lg:text-xl text-muted-foreground font-normal leading-relaxed max-w-3xl mb-12">
          Revv Academy is where B2B marketing leaders, practitioners, and founders learn how pipeline
          actually gets built inside companies that are good at it. Not through a certification. Not through a
          peer community. Through structured training built by operators who&apos;ve run this across dozens of real B2B companies.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a
            href="#programs"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
            style={{
              background: 'linear-gradient(-45deg, #FF3BFF, #ECBFBF, #4E1BB6, #D94FD5)',
              backgroundSize: '300% 300%',
              animation: 'gradient-shift 6s ease infinite',
              boxShadow: '0 8px 32px rgba(78,27,182,0.3)',
            }}
          >
            Explore Programs
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#matcher"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-foreground bg-white border border-border hover:border-primary/30 hover:bg-muted/50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm"
          >
            Help me find the right program
          </a>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {[
            { icon: '🎯', text: 'Cohort-based, live sessions' },
            { icon: '⚡', text: 'Operator-built curriculum' },
            { icon: '🌍', text: 'India · US · UK · Global' },
            { icon: '📊', text: '20+ years B2B experience' },
          ]?.map((pill) => (
            <div
              key={pill?.text}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border text-sm text-muted-foreground shadow-sm"
            >
              <span>{pill?.icon}</span>
              <span className="font-medium">{pill?.text}</span>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div
          className="inline-flex flex-wrap items-center gap-8 px-8 py-5 rounded-2xl bg-white border border-border shadow-sm"
        >
          {[
            { value: '20+', label: 'Years operator experience' },
            { value: '4–8', label: 'Week cohort programs' },
            { value: 'Live', label: 'Not recorded video' },
          ]?.map((stat, i) => (
            <React.Fragment key={stat?.label}>
              {i > 0 && <div className="w-px h-8 bg-border hidden sm:block" />}
              <div className="flex items-center gap-3">
                <div
                  className="text-2xl font-bold tracking-tight"
                  style={{
                    background: 'linear-gradient(-45deg, #4E1BB6, #D94FD5)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat?.value}
                </div>
                <div className="text-xs text-muted-foreground font-medium leading-tight max-w-[90px]">{stat?.label}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  );
}