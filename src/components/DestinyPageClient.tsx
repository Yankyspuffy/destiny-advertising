'use client';

import React, { useState } from 'react';
import { BriefPrefill } from '@/data/content';
import { Navbar } from './Navbar';
import { CampaignSimulatorHero } from './CampaignSimulatorHero';
import { ServiceTicker } from './ServiceTicker';
import { CaseStudies } from './CaseStudies';
import { ServicesSection } from './ServicesSection';
import { ProcessSection } from './ProcessSection';
import { CultureSection } from './CultureSection';
import { InsightsSection } from './InsightsSection';
import { Footer } from './Footer';
import { CampaignBriefDrawer } from './CampaignBriefDrawer';

export function DestinyPageClient() {
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefPrefill, setBriefPrefill] = useState<BriefPrefill | undefined>(
    undefined
  );

  const handleOpenBrief = (prefill?: BriefPrefill) => {
    setBriefPrefill(prefill);
    setBriefOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#F6F5F0] text-[#0A1628]">
      <Navbar onOpenBrief={() => handleOpenBrief()} />

      <CampaignSimulatorHero onLaunchBrief={handleOpenBrief} />

      <ServiceTicker />

      <CaseStudies onOpenBrief={handleOpenBrief} />

      <ServicesSection onOpenBrief={handleOpenBrief} />

      <ProcessSection />

      <CultureSection />

      <InsightsSection onOpenBrief={handleOpenBrief} />

      <Footer onOpenBrief={() => handleOpenBrief()} />

      <CampaignBriefDrawer
        isOpen={briefOpen}
        onClose={() => setBriefOpen(false)}
        prefill={briefPrefill}
      />
    </main>
  );
}
