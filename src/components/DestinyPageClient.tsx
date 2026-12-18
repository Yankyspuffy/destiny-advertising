'use client';

import React, { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { StudioPreloader } from './StudioPreloader';
import { Navbar } from './Navbar';
import { EditorialHero } from './EditorialHero';
import { CaseStudies } from './CaseStudies';
import { ServicesSection } from './ServicesSection';
import { ProcessSection } from './ProcessSection';
import { CultureSection } from './CultureSection';
import { InsightsSection } from './InsightsSection';
import { Footer } from './Footer';
import { CampaignBriefDrawer } from './CampaignBriefDrawer';

export function DestinyPageClient() {
  const [heroReady, setHeroReady] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [initialChannels, setInitialChannels] = useState<string[]>([]);

  const darkZoneRef = useRef<HTMLDivElement>(null);
  const isDarkCanvas = useInView(darkZoneRef, {
    margin: '-25% 0px -25% 0px',
  });

  const handleOpenBrief = (channels?: string[]) => {
    setInitialChannels(channels ?? []);
    setBriefOpen(true);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-700 ease-out ${
        isDarkCanvas
          ? 'bg-[#08111F] text-[#F5F4EF]'
          : 'bg-[#F5F4EF] text-[#08111F]'
      }`}
    >
      {/* 0.85s Once-Per-Session Architectural Shutter */}
      <StudioPreloader onComplete={() => setHeroReady(true)} />

      {/* Tactile Paper Finish Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] opacity-[0.03] paper-grain"
      />

      <Navbar isDark={isDarkCanvas} onOpenBrief={() => handleOpenBrief()} />

      <main>
        <EditorialHero
          onOpenBrief={() => handleOpenBrief()}
          ready={heroReady}
        />

        {/* Dark Cinema Canvas Zone: Selected Work + Capabilities */}
        <div ref={darkZoneRef}>
          <CaseStudies onOpenBrief={handleOpenBrief} />
          <ServicesSection onOpenBrief={handleOpenBrief} />
        </div>

        {/* Returns smoothly to Warm Alabaster Canvas */}
        <ProcessSection />
        <CultureSection />
        <InsightsSection onOpenBrief={handleOpenBrief} />
      </main>

      <Footer onOpenBrief={() => handleOpenBrief()} />

      <CampaignBriefDrawer
        isOpen={briefOpen}
        onClose={() => setBriefOpen(false)}
        initialChannels={initialChannels}
      />
    </div>
  );
}
