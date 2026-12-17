'use client';

import React, { useState } from 'react';
import { BriefChannel } from '@/data/content';
import { Preloader } from '@/components/Preloader';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { CinemaScrollSection } from '@/components/CinemaScrollSection';
import { KineticMarquee } from '@/components/KineticMarquee';
import { CaseStudies } from '@/components/CaseStudies';
import { ServicesSection } from '@/components/ServicesSection';
import { ProcessSection } from '@/components/ProcessSection';
import { InsightsSection } from '@/components/InsightsSection';
import { CultureSection } from '@/components/CultureSection';
import { Footer } from '@/components/Footer';
import { CampaignBriefDrawer } from '@/components/CampaignBriefDrawer';

export default function HomePage() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [preselectedChannels, setPreselectedChannels] = useState<BriefChannel[]>([]);

  const handleOpenBrief = (channels?: BriefChannel[]) => {
    setPreselectedChannels(channels ?? []);
    setBriefOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#06090F] text-white">
      <Preloader onComplete={() => setPreloaderDone(true)} />

      <Navbar onOpenBrief={() => handleOpenBrief()} />

      {/* Full-Bleed Cinematic Editorial Hero */}
      <Hero onOpenBrief={handleOpenBrief} ready={preloaderDone} />

      {/* 400vh Sticky Scroll-Scrubbed Cinema WebP Sequence */}
      <CinemaScrollSection onOpenBrief={handleOpenBrief} />

      {/* Velocity-Reactive Kinetic Typography Marquee */}
      <KineticMarquee />

      {/* Warm Alabaster Full-Width Editorial Case Studies */}
      <CaseStudies onOpenBrief={handleOpenBrief} />

      {/* Deep Obsidian Cursor-Following Preview Services & Capabilities Matrix */}
      <ServicesSection onOpenBrief={handleOpenBrief} />

      {/* Elevated Obsidian 3-Step Process Stepper */}
      <ProcessSection onOpenBrief={() => handleOpenBrief()} />

      {/* Warm Alabaster Insights / Editorial Desk */}
      <InsightsSection onOpenBrief={() => handleOpenBrief()} />

      {/* Studio Culture & Kilimani Office */}
      <CultureSection onOpenBrief={() => handleOpenBrief()} />

      {/* Deep Obsidian Footer & Newsletter */}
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
