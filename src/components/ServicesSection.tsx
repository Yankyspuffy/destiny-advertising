'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { BriefPrefill, CAPABILITY_TABS, SERVICES } from '@/data/content';

interface ServicesSectionProps {
  onOpenBrief: (prefill?: BriefPrefill) => void;
}

export function ServicesSection({ onOpenBrief }: ServicesSectionProps) {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);
  const [activeTabId, setActiveTabId] = useState<string>(CAPABILITY_TABS[0].id);

  const activeTab =
    CAPABILITY_TABS.find((t) => t.id === activeTabId) ?? CAPABILITY_TABS[0];

  return (
    <section
      id="services"
      className="bg-[#0A1628] text-white py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4A73C]">
              02 / CAPABILITIES
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.96] text-white">
              Six core disciplines. One unified campaign
              <span className="text-[#D4A73C]">.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-[#9BA8BC]">
              Media buying, field activations, creative systems, and live campaign
              audits orchestrated under one roof in Kilimani.
            </p>
          </div>
        </div>

        {/* Part A: Interactive Hairline Service Rows */}
        <div className="border-t border-white/12 mt-4">
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            return (
              <div
                key={service.id}
                className="border-b border-white/12 transition-colors"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenId((prev) => (prev === service.id ? null : service.id))
                  }
                  aria-expanded={isOpen}
                  className="w-full py-6 md:py-7 px-1 text-left flex items-center justify-between gap-6 group"
                >
                  <div className="flex items-baseline gap-5 md:gap-10">
                    <span
                      className={`font-mono text-xs md:text-sm font-semibold tracking-[0.16em] transition-colors ${
                        isOpen
                          ? 'text-[#D4A73C]'
                          : 'text-[#9BA8BC] group-hover:text-white'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.03em] transition-colors ${
                        isOpen
                          ? 'text-[#D4A73C]'
                          : 'text-white group-hover:text-[#D4A73C]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                      isOpen
                        ? 'border-[#D4A73C] bg-[#D4A73C] text-[#0A1628]'
                        : 'border-white/15 text-white group-hover:border-[#D4A73C]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 md:pl-[4.25rem] grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                        <div className="lg:col-span-7">
                          <p className="text-base sm:text-lg leading-relaxed text-[#E2E8F0]">
                            {service.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA8BC]">
                            {service.highlights.map((item, idx) => (
                              <React.Fragment key={item}>
                                <span>{item}</span>
                                {idx < service.highlights.length - 1 && (
                                  <span className="text-[#D4A73C]">·</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-5 flex lg:justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenBrief({ channels: [service.briefChannel] })
                            }
                            className="inline-flex items-center gap-2 rounded-none bg-[#D4A73C] hover:bg-[#E2BA57] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A1628] transition-colors"
                          >
                            <span>BRIEF THIS CHANNEL</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Part B: Extended Capabilities Matrix */}
        <div className="mt-14 pt-12 border-t border-white/12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A73C]">
                FULL AGENCY MATRIX
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white">
                Specialized execution across six departments
              </h3>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9BA8BC]">
              SELECT A DISCIPLINE TO INSPECT DELIVERABLES
            </p>
          </div>

          {/* 6 Sharp Horizontal Tab Buttons */}
          <div
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-white/12"
            role="tablist"
            aria-label="Full Agency Matrix"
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
                  className={`pb-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#D4A73C] text-[#D4A73C]'
                      : 'border-transparent text-[#9BA8BC] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-8"
            >
              <p className="max-w-2xl text-sm sm:text-base text-[#CBD5E1]">
                {activeTab.tagline}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeTab.items.map((item, idx) => (
                  <div
                    key={item.name}
                    className="border border-white/12 bg-[#10203A]/60 p-5 hover:border-[#D4A73C]/60 transition-colors"
                  >
                    <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#D4A73C]">
                      0{idx + 1}
                    </span>
                    <h4 className="mt-2.5 text-base font-bold text-white">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#9BA8BC]">
                      {item.detail}
                    </p>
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
