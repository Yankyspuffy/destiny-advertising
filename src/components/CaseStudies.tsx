'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Radio, Sun } from 'lucide-react';
import { BriefChannel, CASE_STUDIES, CaseStudy } from '@/data/content';
import { CaseStudyModal } from './CaseStudyModal';

interface CaseStudiesProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

function CaseStudyArtwork({ motif }: { motif: CaseStudy['visualMotif'] }) {
  if (motif === 'apollo') {
    return (
      <div className="relative h-60 w-full overflow-hidden rounded-sm bg-[#07101E] p-6 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(229,185,76,0.2),transparent_58%)]"
        />
        <svg
          viewBox="0 0 360 180"
          className="absolute right-0 bottom-0 h-44 w-72 opacity-80 transition-transform duration-700 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="265" cy="145" r="24" stroke="#E5B94C" strokeWidth="1.5" />
          <circle cx="265" cy="145" r="52" stroke="#E5B94C" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="5 5" />
          <circle cx="265" cy="145" r="84" stroke="#E5B94C" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="265" cy="145" r="118" stroke="#F5D67B" strokeOpacity="0.2" strokeWidth="1" />
          <path d="M24 150 Q120 88 215 128 T340 85" stroke="#E5B94C" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="265" cy="145" r="5" fill="#F5D67B" />
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5B94C]">
            <Radio className="h-3 w-3" />
            Rural Media Precision
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#94A3B8]">
            01
          </span>
        </div>

        <div className="relative z-10">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#94A3B8]">
            Selected Work
          </p>
          <p className="mt-1 font-serif text-3xl text-white">Apollo Agriculture</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-sm bg-[#0E1B30] p-6 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(245,214,123,0.2),transparent_55%)]"
      />
      <svg
        viewBox="0 0 360 180"
        className="absolute right-0 bottom-0 h-44 w-72 opacity-85 transition-transform duration-700 group-hover:scale-105"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="275" cy="56" r="34" stroke="#F5D67B" strokeWidth="1.5" />
        <circle cx="275" cy="56" r="18" fill="#E5B94C" fillOpacity="0.22" stroke="#E5B94C" strokeWidth="1" />
        <line x1="275" y1="8" x2="275" y2="104" stroke="#E5B94C" strokeOpacity="0.3" />
        <line x1="227" y1="56" x2="323" y2="56" stroke="#E5B94C" strokeOpacity="0.3" />
        <rect x="64" y="96" width="128" height="58" rx="2" stroke="#E5B94C" strokeWidth="1.5" fill="#07101E" fillOpacity="0.7" />
        <line x1="94" y1="154" x2="94" y2="180" stroke="#94A3B8" strokeWidth="3" />
        <line x1="162" y1="154" x2="162" y2="180" stroke="#94A3B8" strokeWidth="3" />
        <line x1="82" y1="120" x2="174" y2="120" stroke="#F5D67B" strokeWidth="2" />
        <line x1="82" y1="134" x2="146" y2="134" stroke="#94A3B8" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5B94C]">
          <Sun className="h-3 w-3" />
          OOH &amp; Activation
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#94A3B8]">
          02
        </span>
      </div>

      <div className="relative z-10">
        <p className="text-[10px] uppercase tracking-[0.24em] text-[#94A3B8]">
          Selected Work
        </p>
        <p className="mt-1 font-serif text-3xl text-white">Sun King</p>
      </div>
    </div>
  );
}

export function CaseStudies({ onOpenBrief }: CaseStudiesProps) {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section
      id="case-studies"
      className="relative bg-[#F7F6F2] text-[#0A1628] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#0A1628]/12 pb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#9A7218]">
              01 — FEATURED CASE STUDIES
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.0] tracking-[-0.025em] text-[#0A1628]">
              Work engineered for commercial scale
              <span className="text-[#9A7218]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#475569]">
            From rural radio frequencies reaching smallholder farmers to commanding
            highway billboards and community roadshows, we turn brand ambition into
            measurable presence across Kenya.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {CASE_STUDIES.map((study, index) => {
            const isLead = index === 0;
            return (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedStudy(study)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStudy(study);
                  }
                }}
                className={`group cursor-pointer rounded-sm border border-[#0A1628]/12 bg-white p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A1628] flex flex-col justify-between ${
                  isLead ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div>
                  <CaseStudyArtwork motif={study.visualMotif} />

                  {/* Architectural Hairline Category Strip */}
                  <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7218]">
                    {study.categories.map((cat, idx) => (
                      <React.Fragment key={cat}>
                        <span>{cat}</span>
                        {idx < study.categories.length - 1 && (
                          <span className="text-[#0A1628]/25">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-[#0A1628] group-hover:text-[#9A7218] transition-colors">
                      {study.client}
                    </h3>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#64748B]">
                      {study.region}
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#334155]">
                    {study.summary}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#0A1628]/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A1628] group-hover:text-[#9A7218] transition-colors">
                    Explore Case Breakdown
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[#0A1628]/15 bg-[#F7F6F2] text-[#0A1628] transition-all group-hover:border-[#0A1628] group-hover:bg-[#0A1628] group-hover:text-[#F5D67B]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.article>
            );
          })}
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
