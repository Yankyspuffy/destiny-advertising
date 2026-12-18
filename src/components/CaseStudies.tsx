'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CASE_STUDIES, CaseStudy } from '@/data/content';
import { CaseStudyModal } from './CaseStudyModal';

interface CaseStudiesProps {
  onOpenBrief: (channels?: string[]) => void;
}

export function CaseStudies({ onOpenBrief }: CaseStudiesProps) {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section
      id="work"
      className="py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Minimal Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] text-[#F5F4EF]">
              Selected work.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#94A0B2]">
              Work that elevates the brand experience and gets our clients talked
              about.
            </p>
          </div>
        </div>

        {/* Museum-Grade Asymmetric 2-Column Gallery (All 6 Real Clients) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-20 md:gap-y-28 mt-16 md:mt-24">
          {CASE_STUDIES.map((study, index) => {
            const isStaggered = index % 2 === 1;
            return (
              <article
                key={study.id}
                onClick={() => setSelectedStudy(study)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStudy(study);
                  }
                }}
                className={`group cursor-pointer ${
                  isStaggered ? 'md:mt-24' : ''
                }`}
              >
                {/* 1. Edge-to-Edge Photograph (Zero Overlaid Text or Pills) */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0E1A2D]">
                  <Image
                    src={study.imageUrl}
                    alt={study.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center brightness-[0.9] contrast-[1.04] group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />
                </div>

                {/* 2 & 3. Client Name + Muted Discipline Line */}
                <div className="pt-5 flex items-baseline justify-between gap-4">
                  <h3 className="text-xl md:text-2xl font-medium tracking-[-0.02em] text-[#F5F4EF] group-hover:text-[#C99E38] transition-colors duration-300">
                    {study.client}
                  </h3>
                  <span className="text-xs md:text-sm text-[#94A0B2] text-right">
                    {study.disciplines}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onStartSimilar={(channels) => {
          setSelectedStudy(null);
          onOpenBrief(channels);
        }}
      />
    </section>
  );
}
