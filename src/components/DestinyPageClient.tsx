'use client';

import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { EditorialHero } from './EditorialHero';
import { CampaignPipeline } from './CampaignPipeline';
import { CaseStudies } from './CaseStudies';
import { ServicesSection } from './ServicesSection';
import { ProcessSection } from './ProcessSection';
import { CultureSection } from './CultureSection';
import { InsightsSection } from './InsightsSection';
import { Footer } from './Footer';
import { CampaignBriefDrawer } from './CampaignBriefDrawer';

export function DestinyPageClient() {
  const [briefOpen, setBriefOpen] = useState(false);
  const [initialChannels, setInitialChannels] = useState<string[]>([]);

  const handleOpenBrief = (channels?: string[]) => {
    setInitialChannels(channels ?? []);
    setBriefOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#0E0E10]">
      {/* Subtle 2.5% Tactile Film-Grain Print Finish */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] opacity-[0.025] paper-grain"
      />

      <Navbar onOpenBrief={() => handleOpenBrief()} />

      <main>
        <EditorialHero onOpenBrief={handleOpenBrief} />
        <CampaignPipeline />
        <CaseStudies onOpenBrief={handleOpenBrief} />
        <ServicesSection onOpenBrief={handleOpenBrief} />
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
