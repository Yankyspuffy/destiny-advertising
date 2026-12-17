'use client';

import React, { useState } from 'react';
import { BriefChannel } from '@/data/content';
import { Navbar } from '@/components/Navbar';
import { ScrollDiorama } from '@/components/diorama/ScrollDiorama';
import { CaseStudies } from '@/components/CaseStudies';
import { ServicesSection } from '@/components/ServicesSection';
import { ProcessSection } from '@/components/ProcessSection';
import { InsightsSection } from '@/components/InsightsSection';
import { CultureSection } from '@/components/CultureSection';
import { Footer } from '@/components/Footer';
import { CampaignBriefDrawer } from '@/components/CampaignBriefDrawer';

export default function HomePage() {
  const [briefOpen, setBriefOpen] = useState(false);
  const [preselectedChannels, setPreselectedChannels] = useState<BriefChannel[]>([]);

  const handleOpenBrief = (channels?: BriefChannel[]) => {
    setPreselectedChannels(channels ?? []);
    setBriefOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#07101E] text-white">
      <Navbar onOpenBrief={() => handleOpenBrief()} />

      {/* Signature 400vh Sticky 3D Scroll Diorama */}
      <ScrollDiorama onOpenBrief={handleOpenBrief} />

      {/* Warm Alabaster Editorial Case Studies */}
      <CaseStudies onOpenBrief={handleOpenBrief} />

      {/* Deep Navy 6 Core Pillars & Capabilities Matrix */}
      <ServicesSection onOpenBrief={handleOpenBrief} />

      {/* Slate Navy 3-Step Process Stepper */}
      <ProcessSection onOpenBrief={() => handleOpenBrief()} />

      {/* Warm Alabaster Insights / Editorial Desk */}
      <InsightsSection onOpenBrief={() => handleOpenBrief()} />

      {/* Slate Navy Culture & Kilimani Studio */}
      <CultureSection onOpenBrief={() => handleOpenBrief()} />

      {/* Deep Navy Footer & Newsletter */}
      <Footer onOpenBrief={() => handleOpenBrief()} />

      {/* Interactive "Make That Move" Campaign Brief Drawer */}
      <CampaignBriefDrawer
        isOpen={briefOpen}
        onClose={() => setBriefOpen(false)}
        initialChannels={preselectedChannels}
      />
    </main>
  );
}
