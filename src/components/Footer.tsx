'use client';

import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-8">
          {/* Logo + Brand */}
          <div className="flex items-center gap-2.5">
            <AppLogo size={32} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            <span className="font-display font-semibold text-base tracking-tight text-foreground hidden sm:block">
              Revv<span className="text-primary">Academy</span>
            </span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 flex-wrap justify-center">
            <a href="#programs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">Programs</a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">About</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">FAQ</a>
            <a href="#results" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 min-h-[44px] flex items-center">Results</a>
          </nav>

          {/* Copyright */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>© 2026 Revv Academy</span>
            <a href="#" className="hover:text-foreground transition-colors duration-200">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors duration-200">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}