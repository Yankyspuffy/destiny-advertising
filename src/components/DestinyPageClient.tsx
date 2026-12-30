'use client';

import { useEffect, useState } from 'react';
import type { CaseStudy, InsightArticle } from '@/data/content';
import { useSmoothScroll } from './SmoothScrollProvider';
import { Navbar } from './Navbar';
import { HeroManifesto } from './HeroManifesto';
import { StorySequence } from './StorySequence';
import { CaseStudies } from './CaseStudies';
import { PartnersWall } from './PartnersWall';
import { ServicesSection } from './ServicesSection';
import { InsightsSection } from './InsightsSection';
import { Footer } from './Footer';
import { CaseStudyModal } from './CaseStudyModal';
import { InsightDrawer } from './InsightDrawer';
import { CampaignBriefDrawer } from './CampaignBriefDrawer';

export function DestinyPageClient() {
  const { setLocked } = useSmoothScroll();
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [selectedArticle, setSelectedArticle] =
    useState<InsightArticle | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [preselectedChannels, setPreselectedChannels] = useState<string[]>([]);

  const isOverlayOpen = Boolean(selectedStudy || selectedArticle || briefOpen);

  useEffect(() => {
    setLocked(isOverlayOpen);
    return () => setLocked(false);
  }, [isOverlayOpen, setLocked]);

  const openBrief = (channels: string[] = []) => {
    setPreselectedChannels(channels);
    setBriefOpen(true);
  };

  return (
    <>
      <Navbar onOpenBrief={() => openBrief()} />
      <main>
        <HeroManifesto onOpenBrief={() => openBrief()} />
        <StorySequence onOpenBrief={() => openBrief()} />
        <CaseStudies onSelectStudy={setSelectedStudy} />
        <PartnersWall />
        <ServicesSection onBriefChannel={(ch) => openBrief([ch])} />
        <InsightsSection onSelectArticle={setSelectedArticle} />
      </main>
      <Footer onOpenBrief={() => openBrief()} />

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onStartBrief={(channels) => openBrief(channels)}
      />
      <InsightDrawer
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenBrief={() => openBrief()}
      />
      <CampaignBriefDrawer
        isOpen={briefOpen}
        preselectedChannels={preselectedChannels}
        onClose={() => setBriefOpen(false)}
      />
    </>
  );
}
