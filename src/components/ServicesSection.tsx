'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Globe,
  Radio,
  Signpost,
  Sparkles,
  Tv,
} from 'lucide-react';
import {
  BriefChannel,
  CAPABILITY_TABS,
  SERVICES,
  ServicePillar,
} from '@/data/content';

interface ServicesSectionProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

function ServiceIcon({ name }: { name: ServicePillar['iconName'] }) {
  const cls = 'h-5 w-5 text-[#E5B94C]';
  switch (name) {
    case 'tv':
      return <Tv className={cls} />;
    case 'radio':
      return <Radio className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'signpost':
      return <Signpost className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
  }
}

export function ServicesSection({ onOpenBrief }: ServicesSectionProps) {
  const [activeTabId, setActiveTabId] = useState(CAPABILITY_TABS[0].id);

  const activeTab =
    CAPABILITY_TABS.find((t) => t.id === activeTabId) ?? CAPABILITY_TABS[0];

  return (
    <section
      id="services"
      className="relative bg-[#07101E] text-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#E5B94C]">
              02 — SERVICES &amp; CAPABILITIES
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.0] tracking-[-0.025em] text-white">
              Six core pillars. One synchronized growth engine
              <span className="text-[#E5B94C]">.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            Every channel works harder when media buying, experiential activations,
            creative craft, and post-campaign analytics share one strategic spine.
          </p>
        </div>

        {/* 6 Core Pillars Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {SERVICES.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group relative bg-[#07101E] p-7 sm:p-8 transition-colors duration-300 hover:bg-[#0E1B30] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <ServiceIcon name={pillar.iconName} />
                  <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#64748B] group-hover:text-[#E5B94C] transition-colors">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-3xl tracking-[-0.015em] text-white">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {pillar.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  {pillar.highlights.map((tag, i) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {i < pillar.highlights.length - 1 && (
                        <span className="text-white/20">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenBrief([pillar.briefChannel])}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5B94C] hover:text-[#F5D67B] transition-colors"
                >
                  <span>Include in Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Capabilities Matrix Tabs */}
        <div className="mt-24 border border-white/10 bg-[#0E1B30]/50 p-6 sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
                CAPABILITIES MATRIX
              </span>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-white">
                End-to-end execution across six disciplines
              </h3>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#94A3B8]">
              Select a discipline below to inspect every specialized capability inside
              our Nairobi studio.
            </p>
          </div>

          {/* Sharp Architectural Underline Tabs */}
          <div
            className="mt-8 flex flex-wrap gap-6 border-b border-white/10"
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
                  className={`relative pb-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-[#E5B94C]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="capability-tab-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#E5B94C]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              <p className="max-w-2xl text-sm sm:text-base text-[#CBD5E1]">
                {activeTab.tagline}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeTab.items.map((item, idx) => (
                  <div
                    key={item.name}
                    className="border border-white/10 bg-[#07101E] p-5 hover:border-[#E5B94C]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E5B94C]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-semibold text-white">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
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
