'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { CAPABILITY_TABS, SERVICES } from '@/data/content';

interface ServicesSectionProps {
  onOpenBrief: (channels?: string[]) => void;
}

export function ServicesSection({ onOpenBrief }: ServicesSectionProps) {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);
  const [activeTabId, setActiveTabId] = useState<string>(CAPABILITY_TABS[0].id);

  const activeTab =
    CAPABILITY_TABS.find((t) => t.id === activeTabId) ?? CAPABILITY_TABS[0];

  return (
    <section
      id="services"
      className="bg-[#0E0E10] text-[#F4F1EA] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2B705]">
              02 / SERVICES INDEX
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#F4F1EA]">
              Six core{' '}
              <span className="font-serif italic font-normal text-[#F2B705]">
                disciplines
              </span>
              .
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-white/65 leading-relaxed">
            Strategy, media buying, creative systems, and measurable field
            activations built under one roof in Nairobi.
          </p>
        </div>

        {/* Electric Ochre Hover-Flip Rows */}
        <div className="border-t border-white/15">
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            return (
              <div
                key={service.id}
                className="group border-b border-white/15 transition-colors duration-200 hover:bg-[#F2B705] hover:text-[#0E0E10]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenId((prev) => (prev === service.id ? null : service.id))
                  }
                  aria-expanded={isOpen}
                  className="w-full py-6 md:py-7 px-3 md:px-5 text-left flex items-center justify-between gap-6"
                >
                  <div className="flex items-baseline gap-5 md:gap-10">
                    <span className="font-mono text-xs font-semibold text-[#F2B705] group-hover:text-[#0E0E10] transition-colors">
                      {service.number}
                    </span>
                    <span className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.025em]">
                      {service.title}
                    </span>
                  </div>

                  <span className="shrink-0">
                    {isOpen ? (
                      <Minus className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 md:px-5 pb-7 md:pl-[4.75rem] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-white/75 group-hover:text-[#0E0E10]/85 transition-colors">
                          {service.description}
                        </p>

                        <button
                          type="button"
                          onClick={() => onOpenBrief([service.channelName])}
                          className="shrink-0 inline-flex items-center gap-2 border border-[#F2B705] group-hover:border-[#0E0E10] text-[#F2B705] group-hover:text-[#0E0E10] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                        >
                          <span>Brief this channel</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* 6-Tab Capabilities Matrix */}
        <div className="mt-16 pt-12 border-t border-white/15">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2B705]">
            CAPABILITIES MATRIX
          </p>

          <div
            className="mt-6 flex flex-wrap gap-2 border-b border-white/15 pb-4"
            role="tablist"
            aria-label="Capabilities Matrix"
          >
            {CAPABILITY_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'bg-[#F2B705] text-[#0E0E10]'
                      : 'text-white/70 hover:text-white border border-white/15'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <p className="lg:col-span-5 text-base sm:text-lg text-white/80 leading-relaxed">
                {activeTab.tagline}
              </p>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeTab.items.map((item, idx) => (
                  <div
                    key={item}
                    className="border border-white/12 px-4 py-3.5 flex items-center justify-between gap-4 hover:border-[#F2B705] transition-colors"
                  >
                    <span className="text-sm font-medium text-[#F4F1EA]">
                      {item}
                    </span>
                    <span className="font-mono text-[10px] text-[#F2B705]">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
