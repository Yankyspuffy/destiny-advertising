'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PIPELINE_STAGES } from '@/data/content';

export function CampaignPipeline() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
  });

  return (
    <section
      id="pipeline"
      ref={sectionRef}
      aria-label="Campaign Pipeline"
      className="bg-[#0E0E10] text-[#F4F1EA] py-20 md:py-28 border-y border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2B705]">
              CAMPAIGN PIPELINE
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.0] text-[#F4F1EA]">
              From brief to verifiable{' '}
              <span className="font-serif italic font-normal text-[#F2B705]">
                impact
              </span>
              .
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-white/65 leading-relaxed">
            Every channel works harder inside one connected sequence—from
            strategy and broadcast buying to street-level recall and ROI audits.
          </p>
        </div>

        {/* SVG Animated Electric Ochre Progress Beam */}
        <div className="relative">
          <div className="hidden lg:block absolute top-5 left-0 right-0 h-8 pointer-events-none">
            <svg
              viewBox="0 0 1200 24"
              fill="none"
              className="w-full h-6 overflow-visible"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Base Track */}
              <path
                d="M 20 12 L 1180 12"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2"
              />
              {/* Glowing Ochre Scroll-Linked Beam */}
              <motion.path
                d="M 20 12 L 1180 12"
                stroke="#F2B705"
                strokeWidth="2.5"
                strokeLinecap="square"
                style={{
                  pathLength,
                  filter: 'drop-shadow(0 0 8px rgba(242, 183, 5, 0.7))',
                }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PIPELINE_STAGES.map((stage) => (
              <motion.div
                key={stage.number}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group flex flex-col"
              >
                {/* Node Marker */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-[#F2B705]/60 bg-[#0E0E10] font-mono text-xs font-semibold text-[#F2B705] transition-colors group-hover:bg-[#F2B705] group-hover:text-[#0E0E10]">
                    {stage.number}
                  </span>
                  <span className="h-px flex-1 bg-white/15 lg:hidden" />
                </div>

                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F1EA] group-hover:text-[#F2B705] transition-colors">
                  {stage.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2B705]/85">
                  {stage.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {stage.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
