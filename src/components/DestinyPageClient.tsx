'use client';

import React, { useState } from 'react';
import { StudioPreloader } from './StudioPreloader';
import { Navbar } from './Navbar';
import { EditorialHero } from './EditorialHero';
import { ClientMarquee } from './ClientMarquee';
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

  const handleOpenBrief = (channels?: string[]) => {
    setInitialChannels(channels ?? []);
    setBriefOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B1F3A] text-white">
      {/* 0.85s Once-Per-Session Architectural Shutter */}
      <StudioPreloader onComplete={() => setHeroReady(true)} />

      {/* Tactile Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] opacity-[0.025] paper-grain"
      />

      <Navbar onOpenBrief={() => handleOpenBrief()} />

      <main>
        <EditorialHero onOpenBrief={handleOpenBrief} ready={heroReady} />

        {/* Smooth Dark-to-Dark Transition into Selected Work & Capabilities */}
        <div className="bg-[#0B1F3A] text-[#F5F4EF]">
          <CaseStudies onOpenBrief={handleOpenBrief} />
          <ServicesSection onOpenBrief={handleOpenBrief} />
        </div>

        {/* Light Editorial Sections */}
        <div className="bg-[#F5F4EF] text-[#08111F]">
          <ClientMarquee />
          <ProcessSection />
          <CultureSection />
          <InsightsSection onOpenBrief={handleOpenBrief} />
        </div>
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
