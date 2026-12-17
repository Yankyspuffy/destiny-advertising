'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { BriefPrefill, CASE_STUDIES, CaseStudy } from '@/data/content';
import { CaseStudyModal } from './CaseStudyModal';

interface CaseStudiesProps {
  onOpenBrief: (prefill?: BriefPrefill) => void;
}

export function CaseStudies({ onOpenBrief }: CaseStudiesProps) {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section
      id="work"
      className="bg-[#F6F5F0] text-[#0A1628] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* 12-Col Swiss Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#0A1628]/14">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#525E70]">
              01 / SELECTED WORK
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.96] text-[#0A1628]">
              Campaigns built for recall &amp; scale
              <span className="text-[#D4A73C]">.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#525E70]">
              We work to inspire them and produce work that is bold, memorable and
              relevant. Work that elevates the brand experience and gets our
              clients talked about.
            </p>
          </div>
        </div>

        {/* Asymmetric 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10 items-stretch">
          {CASE_STUDIES.map((study, idx) => {
            const isLead = idx === 0;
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
                className={`group cursor-pointer border border-[#0A1628]/14 bg-white flex flex-col justify-between transition-colors hover:border-[#0A1628] ${
                  isLead ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div>
                  {/* High-Contrast Photography Frame */}
                  <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#0A1628]">
                    <Image
                      src={study.imageUrl}
                      alt={study.imageAlt}
                      fill
                      className="object-cover object-center contrast-110 group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/85 via-[#0A1628]/25 to-transparent"
                    />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-white/90">
                      <span>CASE 0{idx + 1}</span>
                      <span className="text-[#D4A73C]">{study.region}</span>
                    </div>

                    {/* Bottom Metric Ribbon */}
                    <div className="absolute bottom-0 inset-x-0 px-5 py-3 bg-[#0A1628]/80 border-t border-white/15 flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#D4A73C]">
                        {study.ribbon}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 md:p-8">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#525E70]">
                      {study.categories.join(' · ')}
                    </p>

                    <h3 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A1628] group-hover:text-[#D4A73C] transition-colors">
                      {study.client}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525E70]">
                      {study.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 md:px-8 pb-6 pt-4 border-t border-[#0A1628]/10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A1628]">
                  <span>OPEN CASE STUDY</span>
                  <span className="text-[#D4A73C]">↗</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onBuildSimilar={(channels) => {
          const current = selectedStudy;
          setSelectedStudy(null);
          onOpenBrief({
            brandName: current ? `${current.client} Benchmark` : undefined,
            channels,
          });
        }}
      />
    </section>
  );
}
