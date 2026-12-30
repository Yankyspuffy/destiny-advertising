'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CASE_STUDIES,
  WORK_FILTERS,
  type CaseStudy,
  type WorkFilter,
} from '@/data/content';

interface CaseStudiesProps {
  onSelectStudy: (study: CaseStudy) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function CaseStudyVisual({
  study,
  interactive = false,
}: {
  study: CaseStudy;
  interactive?: boolean;
}) {
  if (study.visualMode === 'photo') {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C2142]/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={study.imageUrl}
          alt={study.imageAlt}
          className={`w-full h-full object-cover scale-[1.06] ${
            interactive
              ? 'group-hover:scale-[1.1] transition-transform duration-700 ease-out'
              : ''
          }`}
        />
      </div>
    );
  }

  const isLightMarkCard =
    study.id === 'apollo-agriculture' || study.id === 'basf';

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden flex flex-col justify-between p-6 md:p-8"
      style={{
        backgroundColor: study.posterBg ?? '#0C2142',
        color: study.posterInk ?? '#FFFFFF',
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] opacity-75">
        <span>{study.posterSub ?? 'Campaign'}</span>
        <span>{study.region}</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-4 min-h-0">
        {isLightMarkCard ? (
          <div
            className={`bg-white px-7 py-5 shadow-sm max-w-[82%] max-h-full flex items-center justify-center ${
              interactive
                ? 'group-hover:scale-[1.04] transition-transform duration-500 ease-out'
                : ''
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={study.imageUrl}
              alt={study.imageAlt}
              className="max-h-28 md:max-h-36 w-auto object-contain"
            />
          </div>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={study.imageUrl}
            alt={study.imageAlt}
            className={`max-h-[82%] max-w-[88%] object-contain ${
              interactive
                ? 'group-hover:scale-[1.04] transition-transform duration-500 ease-out'
                : ''
            }`}
          />
        )}
      </div>

      <div
        className="pt-3.5 border-t flex items-baseline justify-between gap-4"
        style={{
          borderColor:
            study.posterInk === '#0A0D12'
              ? 'rgba(10,13,18,0.2)'
              : 'rgba(255,255,255,0.22)',
        }}
      >
        <p className="font-display font-bold text-base md:text-lg tracking-[-0.02em] leading-tight">
          {study.posterTagline}
        </p>
      </div>
    </div>
  );
}

export function CaseStudies({ onSelectStudy }: CaseStudiesProps) {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>('All');

  const filtered =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.filterTags.includes(activeFilter));

  return (
    <section
      id="work"
      className="bg-white text-[#0A0D12] border-b border-[#0C2142]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0C2142]/12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2142]/60">
              Our Case Studies
            </p>
            <h2 className="mt-3 font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.3rem,5vw,4.35rem)] text-[#0C2142]">
              Real brands. Real campaigns.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies"
            className="flex flex-wrap gap-2"
          >
            {WORK_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 h-10 text-xs font-semibold uppercase tracking-[0.08em] border transition-colors ${
                    active
                      ? 'bg-[#0C2142] text-white border-[#0C2142]'
                      : 'bg-white text-[#0C2142] border-[#0C2142]/18 hover:border-[#0C2142]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 md:gap-y-20"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((study, idx) => (
              <motion.article
                key={study.id}
                layout
                initial={{
                  opacity: 0,
                  clipPath: 'inset(10% 0% 0% 0%)',
                }}
                whileInView={{
                  opacity: 1,
                  clipPath: 'inset(0% 0% 0% 0%)',
                }}
                exit={{ opacity: 0, scale: 0.98 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.58, delay: (idx % 2) * 0.08, ease: EASE }}
                className={idx % 2 === 1 ? 'md:mt-14' : ''}
              >
                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  className="group block w-full text-left focus:outline-none"
                >
                  <div className="border border-[#0C2142]/10">
                    <CaseStudyVisual study={study} interactive />
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#0C2142]/14 pb-5">
                    <div>
                      <h3 className="font-display text-2xl md:text-[28px] font-bold tracking-[-0.03em] text-[#0C2142] group-hover:text-[#14376D] transition-colors">
                        {study.client}
                      </h3>
                      <p className="mt-1 text-sm text-[#0A0D12]/60">
                        {study.disciplines}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-display text-2xl text-[#0C2142] group-hover:translate-x-1.5 transition-transform duration-200 mt-0.5"
                    >
                      →
                    </span>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
