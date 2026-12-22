import React, { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Lenis from 'lenis';
import { Locale } from './lib/content';
import { Header } from './components/Header';
import { MobileStickyBar } from './components/MobileStickyBar';
import { JsonLd } from './components/JsonLd';
import { HeroSection } from './components/sections/HeroSection';
import { QuickFactsSection } from './components/sections/QuickFactsSection';
import { WhyMghSection } from './components/sections/WhyMghSection';
import { LocationSection } from './components/sections/LocationSection';
import { MasterplanSection } from './components/sections/MasterplanSection';
import { GallerySection } from './components/sections/GallerySection';
import { ProgressSection } from './components/sections/ProgressSection';
import { FacilitiesSection } from './components/sections/FacilitiesSection';
import { PlotOptionsSection } from './components/sections/PlotOptionsSection';
import { BookingStepsSection } from './components/sections/BookingStepsSection';
import { DocumentsSection } from './components/sections/DocumentsSection';
import { VideoLibrarySection } from './components/sections/VideoLibrarySection';
import { FaqSection } from './components/sections/FaqSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { FooterSection } from './components/sections/FooterSection';

export const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ur' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#1B2420]">
      <JsonLd />
      <Header locale={locale} onToggleLocale={() => setLocale((l) => (l === 'en' ? 'ur' : 'en'))} />

      <main>
        <HeroSection locale={locale} />
        <QuickFactsSection locale={locale} />
        <WhyMghSection locale={locale} />
        <LocationSection locale={locale} />
        <MasterplanSection locale={locale} />
        <GallerySection locale={locale} />
        <ProgressSection locale={locale} />
        <FacilitiesSection locale={locale} />
        <PlotOptionsSection locale={locale} />
        <BookingStepsSection locale={locale} />
        <DocumentsSection locale={locale} />
        <VideoLibrarySection locale={locale} />
        <FaqSection locale={locale} />
        <FinalCtaSection locale={locale} />
      </main>

      <FooterSection locale={locale} />
      <MobileStickyBar locale={locale} />
      <Analytics />
    </div>
  );
};

export default App;
