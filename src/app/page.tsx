import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ProblemSection from '@/app/components/ProblemSection';
import WhoItsForSection from '@/app/components/WhoItsForSection';
import HowItsDifferentSection from '@/app/components/HowItsDifferentSection';
import ProgramsSection from '@/app/components/ProgramsSection';
import CredibilitySection from '@/app/components/CredibilitySection';
import ResultsSection from '@/app/components/ResultsSection';
import FAQSection from '@/app/components/FAQSection';
import CTASection from '@/app/components/CTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <ProblemSection />
      <WhoItsForSection />
      <HowItsDifferentSection />
      <ProgramsSection />
      <CredibilitySection />
      <ResultsSection />
      <CTASection />
      <FAQSection />
      <Footer />
    </main>
  );
}