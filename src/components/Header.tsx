'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Programs', href: '#programs' },
  { label: 'About', href: '#about' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const handleScroll = () => setMobileOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav-scrolled' : 'glass-nav'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <AppLogo
              size={36}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display font-700 text-lg tracking-tight text-foreground hidden sm:block">
              Revv<span className="text-primary">Academy</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 group"
              >
                {link?.label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#programs"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-primary-foreground bg-primary hover:bg-accent transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Explore Programs
            </a>

            {/* Hamburger */}
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full glass-panel"
            >
              <div className="flex flex-col gap-[5px] items-end w-4">
                <span
                  className={`h-[1.5px] bg-foreground rounded-full transition-all duration-300 ${
                    mobileOpen ? 'w-full rotate-45 translate-y-[6.5px]' : 'w-full'
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-foreground rounded-full transition-all duration-300 ${
                    mobileOpen ? 'w-0 opacity-0' : 'w-3/4'
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-foreground rounded-full transition-all duration-300 ${
                    mobileOpen ? 'w-full -rotate-45 -translate-y-[6.5px]' : 'w-1/2'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-nav-scrolled border-t border-border">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                onClick={handleNavClick}
                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-200 min-h-[44px] flex items-center"
              >
                {link?.label}
              </a>
            ))}
            <a
              href="#programs"
              onClick={handleNavClick}
              className="mt-2 px-4 py-3 rounded-full text-sm font-semibold text-primary-foreground bg-primary hover:bg-accent transition-colors duration-200 text-center min-h-[44px] flex items-center justify-center"
            >
              Explore Programs
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}