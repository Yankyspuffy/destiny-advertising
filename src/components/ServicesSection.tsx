'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CORE_COMPETENCIES, SERVICES } from '@/data/content';

interface ServicesSectionProps {
  onBriefChannel: (channel: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesSection({ onBriefChannel }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const activeService =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="bg-white text-[#0A0D12] border-b border-[#0C2142]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* Part A: 6 Core Services Interactive Split */}
        <div className="mb-12 md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2142]/60">
            Services
          </p>
          <h2 className="mt-3 font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.3rem,5vw,4.25rem)] text-[#0C2142] max-w-3xl">
            Six disciplines. One cohesive push.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left selector rows */}
          <div className="lg:col-span-6 border-t border-[#0C2142]/14 divide-y divide-[#0C2142]/14 border-b">
            {SERVICES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`w-full text-left px-5 md:px-6 py-5 md:py-6 flex items-center justify-between gap-4 transition-colors duration-200 border-l-[4px] ${
                    isActive
                      ? 'bg-[#0C2142] text-white border-l-[#BDBF32]'
                      : 'bg-white text-[#0C2142] border-l-transparent hover:bg-[#F3F4F1]'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`text-xs font-semibold tracking-[0.12em] ${
                        isActive ? 'text-[#BDBF32]' : 'text-[#0C2142]/50'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="font-display text-xl md:text-2xl font-bold tracking-[-0.025em]">
                      {service.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-lg transition-transform duration-200 ${
                      isActive ? 'text-[#BDBF32] translate-x-1' : 'text-[#0C2142]/40'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right sticky detail panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="bg-[#F3F4F1] border border-[#0C2142]/10 overflow-hidden flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0C2142]/10 border-b border-[#0C2142]/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeService.imageUrl}
                      alt={activeService.imageAlt}
                      className={`w-full h-full object-cover ${
                        activeService.cropRoundedEdges ? 'scale-[1.06]' : ''
                      }`}
                    />
                  </div>

                  <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]/60">
                        Service {activeService.number} / 06
                      </p>
                      <h3 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#0C2142]">
                        {activeService.title}
                      </h3>
                      <p className="mt-4 text-base md:text-[17px] leading-[1.7] text-[#0A0D12]/80">
                        {activeService.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#0C2142]/12">
                      <button
                        type="button"
                        onClick={() => onBriefChannel(activeService.channelName)}
                        className="inline-flex items-center gap-2.5 bg-[#0C2142] text-white hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors px-6 h-12 text-sm font-semibold"
                      >
                        <span>Get in Touch About {activeService.title}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Part B: All 9 Core Competencies Matrix */}
        <div className="mt-20 md:mt-24 pt-16 border-t border-[#0C2142]/12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2142]/60">
                Full Scope
              </p>
              <h3 className="mt-2 font-display text-2xl md:text-4xl font-bold tracking-[-0.03em] text-[#0C2142]">
                Core Competencies.
              </h3>
            </div>
            <p className="text-sm text-[#0A0D12]/65 max-w-sm">
              Every capability required to take a brief from strategy through
              reconciliation and post-campaign ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0C2142]/12 border border-[#0C2142]/12">
            {CORE_COMPETENCIES.map((group) => (
              <div
                key={group.id}
                className="bg-white p-7 md:p-8 flex flex-col justify-between"
              >
                <h4 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0C2142] pb-3 border-b-2 border-[#BDBF32] self-start">
                  {group.title}
                </h4>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-[14px] leading-snug text-[#0A0D12]/75 flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] w-1.5 h-1.5 bg-[#0C2142] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
