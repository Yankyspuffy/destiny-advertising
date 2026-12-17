'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BriefChannel, CASE_STUDIES, CaseStudy } from '@/data/content';
import { CaseStudyModal } from './CaseStudyModal';
import { TextReveal } from './Reveal';

interface CaseStudiesProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

interface CaseStudyShowcaseProps {
  study: CaseStudy;
  index: number;
  onSelect: (study: CaseStudy) => void;
}

function CaseStudyShowcase({ study, index, onSelect }: CaseStudyShowcaseProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0.04, 0.36],
    ['inset(12% 6% 12% 6%)', 'inset(0% 0% 0% 0%)']
  );

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <article
      onClick={() => onSelect(study)}
      role="button"
      tabIndex={0}
      data-cursor="view"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(study);
        }
      }}
      className="group cursor-pointer border-b border-[#0A1628]/15 pb-14 sm:pb-20"
    >
      {/* Scroll-Linked Clip-Path + Parallax Photography Frame */}
      <motion.div
        ref={frameRef}
        style={{ clipPath }}
        className="relative h-[320px] sm:h-[460px] lg:h-[580px] w-full overflow-hidden bg-[#06090F]"
      >
        <motion.div
          style={{ y: imageY }}
          className="relative -top-[9%] h-[118%] w-full will-change-transform"
        >
          <Image
            src={study.imageUrl}
            alt={study.imageAlt}
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center contrast-110 transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06090F]/80 via-[#06090F]/15 to-transparent"
        />

        {/* Top Corner Index */}
        <div className="pointer-events-none absolute top-6 left-6 right-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-white/90">
          <span>CASE 0{index + 1}</span>
          <span className="text-[#E5B94C]">{study.region}</span>
        </div>

        {/* Bottom Accent Strip */}
        <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5D67B]">
            {study.accentLabel}
          </span>
          <span className="inline-flex h-11 w-11 items-center justify-center bg-[#E5B94C] text-[#06090F] transition-transform duration-300 group-hover:scale-110">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </motion.div>

      {/* Oversized Client Title + Category Metadata + Summary */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7218]">
            {study.categories.join(' · ')}
          </div>

          <TextReveal delay={0.06}>
            <h3 className="mt-3 font-sans font-extrabold uppercase text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[0.94] text-[#0A1628] transition-colors group-hover:text-[#9A7218]">
              {study.client}
            </h3>
          </TextReveal>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <p className="text-base sm:text-lg leading-relaxed text-[#334155]">
            {study.summary}
          </p>

          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A1628] group-hover:text-[#9A7218] transition-colors">
            <span>VIEW CAMPAIGN BREAKDOWN</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function CaseStudies({ onOpenBrief }: CaseStudiesProps) {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section
      id="case-studies"
      className="relative bg-[#F7F6F2] text-[#0A1628] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#0A1628]/15 pb-12">
          <div className="max-w-3xl">
            <TextReveal>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9A7218]">
                01 — SELECTED CASE STUDIES
              </span>
            </TextReveal>
            <TextReveal delay={0.08}>
              <h2 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-[-0.03em] text-[#0A1628]">
                Work engineered for commercial scale
                <span className="text-[#9A7218]">.</span>
              </h2>
            </TextReveal>
          </div>

          <TextReveal delay={0.14}>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#475569]">
              From rural radio frequencies reaching smallholder farmers to commanding
              highway billboards and community roadshows, we turn brand ambition into
              measurable presence across Kenya.
            </p>
          </TextReveal>
        </div>

        {/* Full-Width Stacked Editorial Showcases */}
        <div className="mt-16 space-y-24 sm:space-y-32">
          {CASE_STUDIES.map((study, index) => (
            <CaseStudyShowcase
              key={study.id}
              study={study}
              index={index}
              onSelect={setSelectedStudy}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onOpenBrief={(channels) => {
          setSelectedStudy(null);
          onOpenBrief(channels);
        }}
      />
    </section>
  );
}
