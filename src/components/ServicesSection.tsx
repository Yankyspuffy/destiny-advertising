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
      className="relative bg-[#07101E] text-white py-24 sm:py-32 bg-architectural-grid"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
              <span className="h-px w-8 bg-[#E5B94C]" />
              Services &amp; Capabilities
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.04] tracking-tight text-white">
              Six core pillars. One{' '}
              <span className="italic text-[#E5B94C]">synchronized</span> growth
              engine.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            Every channel works harder when media buying, experiential activations,
            creative craft, and post-campaign analytics share one strategic spine.
          </p>
        </div>

        {/* 6 Core Pillars Interactive Bento Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group relative rounded-2xl border border-white/10 bg-[#0E1B30]/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#E5B94C]/60 hover:bg-[#0E1B30] hover:shadow-gold-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5B94C]/30 bg-[#07101E]">
                    <ServiceIcon name={pillar.iconName} />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#64748B] group-hover:text-[#E5B94C] transition-colors">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-3xl text-white">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {pillar.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pillar.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#07101E]/70 px-3 py-1 text-[11px] font-medium text-[#94A3B8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenBrief([pillar.briefChannel])}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5B94C] hover:text-[#F5D67B] transition-colors"
                >
                  <span>Include in Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Capabilities Matrix Tabs */}
        <div className="mt-24 rounded-3xl border border-white/10 bg-[#0E1B30]/60 p-6 sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
                Capabilities Matrix
              </span>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-white">
                End-to-end execution across six disciplines
              </h3>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#94A3B8]">
              Select a discipline below to inspect every specialized capability inside
              our Nairobi studio.
            </p>
          </div>

          {/* Tabs Bar */}
          <div
            className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-4"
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
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-[#07101E]'
                      : 'text-[#94A3B8] hover:text-white bg-[#07101E]/60 border border-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="capability-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#E5B94C]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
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
                    className="rounded-2xl border border-white/10 bg-[#07101E]/80 p-5 hover:border-[#E5B94C]/45 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-[#E5B94C]">
                        0{idx + 1}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E5B94C]/70" />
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
