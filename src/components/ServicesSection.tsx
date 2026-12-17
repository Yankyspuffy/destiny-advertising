'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  BriefChannel,
  CAPABILITY_TABS,
  SERVICES,
  ServicePillar,
} from '@/data/content';
import { TextReveal } from './Reveal';

interface ServicesSectionProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

export function ServicesSection({ onOpenBrief }: ServicesSectionProps) {
  const [hoveredPillar, setHoveredPillar] = useState<ServicePillar | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);
  const [activeTabId, setActiveTabId] = useState(CAPABILITY_TABS[0].id);

  const listRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const previewX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.5 });
  const previewY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.5 });

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const activeTab =
    CAPABILITY_TABS.find((t) => t.id === activeTabId) ?? CAPABILITY_TABS[0];

  return (
    <section
      id="services"
      className="relative bg-[#06090F] text-white py-24 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-12">
          <div className="max-w-3xl">
            <TextReveal>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#E5B94C]">
                02 — SERVICES &amp; CAPABILITIES
              </span>
            </TextReveal>
            <TextReveal delay={0.08}>
              <h2 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-[-0.03em] text-white">
                Six core pillars. One synchronized growth engine
                <span className="text-[#E5B94C]">.</span>
              </h2>
            </TextReveal>
          </div>
          <TextReveal delay={0.14}>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#94A3B8]">
              Every channel works harder when media buying, experiential activations,
              creative craft, and post-campaign analytics share one strategic spine.
            </p>
          </TextReveal>
        </div>

        {/* Full-Width Architectural List with Cursor-Following Floating Preview */}
        <div
          ref={listRef}
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredPillar(null)}
          className="relative mt-12 border-b border-white/10"
        >
          {/* Floating Tilted Editorial Image Preview (Desktop Hover Only, pointer-events-none) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden lg:block overflow-visible"
          >
            <AnimatePresence>
              {hoveredPillar && (
                <motion.div
                  key={hoveredPillar.id}
                  style={{
                    x: previewX,
                    y: previewY,
                  }}
                  initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  exit={{ opacity: 0, scale: 0.88, rotate: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -top-28 left-8 h-56 w-80 overflow-hidden border border-[#E5B94C]/40 bg-[#0A101A] shadow-2xl"
                >
                  <Image
                    src={hoveredPillar.previewImage}
                    alt={hoveredPillar.previewAlt}
                    fill
                    sizes="320px"
                    className="object-cover contrast-110 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06090F]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5D67B]">
                    <span>{hoveredPillar.number}</span>
                    <span>{hoveredPillar.title}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {SERVICES.map((pillar) => {
            const isHovered = hoveredPillar?.id === pillar.id;
            const isDimmed = hoveredPillar !== null && !isHovered;
            const isExpanded = expandedId === pillar.id;

            return (
              <div
                key={pillar.id}
                onMouseEnter={() => {
                  setHoveredPillar(pillar);
                  setExpandedId(pillar.id);
                }}
                onClick={() =>
                  setExpandedId((prev) => (prev === pillar.id ? null : pillar.id))
                }
                className={`group relative z-10 cursor-pointer border-t border-white/10 transition-all duration-300 ${
                  isDimmed ? 'lg:opacity-35' : 'opacity-100'
                }`}
              >
                <div className="px-2 sm:px-6 py-7 sm:py-9">
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-baseline gap-6 sm:gap-12">
                      <span
                        className={`font-mono text-xs sm:text-sm font-semibold tracking-[0.2em] transition-colors duration-300 ${
                          isHovered || isExpanded ? 'text-[#E5B94C]' : 'text-[#64748B]'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <h3
                        className={`font-sans font-bold text-3xl md:text-5xl tracking-[-0.03em] transition-colors duration-300 ${
                          isHovered || isExpanded ? 'text-[#E5B94C]' : 'text-white'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
                        {pillar.highlights[0]}
                      </span>
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center border transition-all duration-300 ${
                          isHovered || isExpanded
                            ? 'border-[#E5B94C] bg-[#E5B94C] text-[#06090F] rotate-45'
                            : 'border-white/15 text-white/70'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Smooth Description Expansion */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 sm:pl-[4.75rem] grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                          <div className="lg:col-span-7">
                            <p className="text-base sm:text-lg leading-relaxed text-[#E2E8F0]">
                              {pillar.description}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#94A3B8]">
                              {pillar.highlights.map((tag, idx) => (
                                <React.Fragment key={tag}>
                                  <span>{tag}</span>
                                  {idx < pillar.highlights.length - 1 && (
                                    <span className="text-[#E5B94C]">·</span>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>

                          <div className="lg:col-span-5 flex lg:justify-end">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenBrief([pillar.briefChannel]);
                              }}
                              className="inline-flex items-center gap-2.5 rounded-none border border-[#E5B94C] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5B94C] transition-colors hover:bg-[#E5B94C] hover:text-[#06090F]"
                            >
                              <span>Include in Brief</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Capabilities Matrix Tabs */}
        <div className="mt-24 border border-white/15 bg-[#0A101A] p-6 sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
                CAPABILITIES MATRIX
              </span>
              <TextReveal delay={0.05}>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-white">
                  End-to-end execution across six disciplines
                </h3>
              </TextReveal>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#94A3B8]">
              Select a discipline below to inspect every specialized capability inside
              our Nairobi studio.
            </p>
          </div>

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
                    className="border border-white/10 bg-[#06090F] p-5 hover:border-[#E5B94C]/50 transition-colors"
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
