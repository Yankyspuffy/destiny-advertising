'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { HERO_ACCORDION_PANELS } from '@/data/content';
import { Magnetic } from './Magnetic';
import { ShowreelModal } from './ShowreelModal';

interface EditorialHeroProps {
  onOpenBrief: (channels?: string[]) => void;
}

const SPRING = { type: 'spring' as const, stiffness: 180, damping: 24 };

export function EditorialHero({ onOpenBrief }: EditorialHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showreelOpen, setShowreelOpen] = useState(false);

  const activePanel = HERO_ACCORDION_PANELS[activeIndex];

  return (
    <section
      id="top"
      aria-label="Destiny Advertising Hero"
      className="bg-[#F4F1EA] text-[#0E0E10] min-h-[calc(100svh-80px)] flex flex-col justify-between py-6 md:py-8"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10 flex flex-col justify-between flex-1 gap-6 md:gap-8">
        {/* Top Masthead: Mixed-Serif Headline + Cycling Inline Frame + Copy/CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display font-bold tracking-[-0.035em] leading-[1.0] text-[clamp(2.65rem,5.9vw,5.4rem)] text-[#0E0E10]">
              <span className="block pb-[0.12em] -mb-[0.12em]">
                Make your{' '}
                {/* Cycling Inline Campaign Frame */}
                <span className="hidden sm:inline-block align-middle mx-1 relative w-[124px] md:w-[152px] h-[54px] md:h-[68px] overflow-hidden bg-[#0E0E10] border border-[#0E0E10]/15 -translate-y-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activePanel.id}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35 }}
                      className="block w-full h-full relative"
                    >
                      {activePanel.mediaType === 'video' ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          src={activePanel.mediaSrc}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Image
                          src={activePanel.mediaSrc}
                          alt={activePanel.mediaAlt ?? ''}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>

              {/* Descender-safe line for 'g' in 'advertising' */}
              <span className="block pb-[0.18em] -mb-[0.18em]">
                advertising{' '}
                <span className="font-serif italic font-normal tracking-[-0.01em] text-[#0E0E10]">
                  move
                </span>
                <span className="text-[#F2B705]">.</span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5 lg:pb-1">
            <p className="text-sm sm:text-base leading-relaxed text-[#0E0E10]/70">
              We help businesses co-create memorable experiences that scale
              their solutions to a wider audience across Kenya and East Africa.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic maxOffset={6}>
                <button
                  type="button"
                  onClick={() => onOpenBrief(activePanel.channels)}
                  className="inline-flex items-center gap-2 bg-[#0E0E10] text-[#F4F1EA] hover:bg-[#F2B705] hover:text-[#0E0E10] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-colors"
                >
                  <span>Make that Move</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </Magnetic>

              <button
                type="button"
                onClick={() => setShowreelOpen(true)}
                className="inline-flex items-center gap-2 border border-[#0E0E10]/20 text-[#0E0E10] hover:border-[#0E0E10] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] px-5 py-3.5 transition-colors"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Showreel</span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 4-Panel Expanding Campaign Accordion */}
        <div className="hidden lg:flex gap-2.5 h-[46vh] min-h-[340px] max-h-[480px] w-full">
          {HERO_ACCORDION_PANELS.map((panel, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={panel.id}
                layout
                transition={SPRING}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  if (isActive && panel.mediaType === 'video') {
                    setShowreelOpen(true);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`relative overflow-hidden bg-[#0E0E10] cursor-pointer border transition-colors ${
                  isActive
                    ? 'flex-[5] border-[#0E0E10]'
                    : 'flex-[1] border-[#0E0E10]/15 hover:border-[#F2B705]'
                }`}
              >
                {/* Media Layer */}
                <div className="absolute inset-0">
                  {panel.mediaType === 'video' ? (
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      src={panel.mediaSrc}
                      className={`h-full w-full object-cover transition-transform duration-700 ${
                        isActive ? 'scale-100 opacity-90' : 'scale-105 opacity-45'
                      }`}
                    />
                  ) : (
                    <Image
                      src={panel.mediaSrc}
                      alt={panel.mediaAlt ?? ''}
                      fill
                      sizes="(max-width: 1280px) 60vw, 800px"
                      className={`object-cover object-center transition-all duration-700 ${
                        isActive
                          ? 'scale-100 opacity-95 grayscale-0'
                          : 'scale-105 opacity-45 grayscale'
                      }`}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? 'bg-gradient-to-t from-[#0E0E10]/85 via-[#0E0E10]/20 to-transparent'
                        : 'bg-[#0E0E10]/65'
                    }`}
                  />
                </div>

                {/* Panel Content */}
                <div className="relative z-10 flex h-full flex-col justify-between p-5 text-[#F4F1EA]">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.14em] ${
                        isActive ? 'text-[#F2B705]' : 'text-white/60'
                      }`}
                    >
                      {panel.index}
                    </span>

                    {isActive && panel.mediaType === 'video' && (
                      <span className="inline-flex items-center gap-1.5 bg-[#F2B705] text-[#0E0E10] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                        <Play className="h-2.5 w-2.5 fill-current" />
                        <span>Play Reel</span>
                      </span>
                    )}
                  </div>

                  {isActive ? (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="max-w-lg"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2B705]">
                        {panel.eyebrow}
                      </p>
                      <p className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-white">
                        {panel.title}
                      </p>
                      <p className="mt-1.5 text-sm text-white/80">
                        {panel.subtitle}
                      </p>
                    </motion.div>
                  ) : (
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 whitespace-nowrap [writing-mode:vertical-rl] rotate-180 self-start">
                      {panel.label}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Tap-to-Expand Stack */}
        <div className="lg:hidden flex flex-col gap-2">
          {HERO_ACCORDION_PANELS.map((panel, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={panel.id}
                onClick={() => {
                  if (isActive && panel.mediaType === 'video') {
                    setShowreelOpen(true);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`relative overflow-hidden bg-[#0E0E10] text-white transition-all duration-300 ${
                  isActive ? 'h-56' : 'h-14'
                }`}
              >
                {isActive && (
                  <>
                    {panel.mediaType === 'video' ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        src={panel.mediaSrc}
                        className="absolute inset-0 h-full w-full object-cover opacity-80"
                      />
                    ) : (
                      <Image
                        src={panel.mediaSrc}
                        alt={panel.mediaAlt ?? ''}
                        fill
                        sizes="100vw"
                        className="object-cover opacity-85"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/90 via-[#0E0E10]/30 to-transparent"
                    />
                  </>
                )}

                <div className="relative z-10 flex h-full flex-col justify-between p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#F2B705]">
                        {panel.index}
                      </span>
                      <span className="font-display text-sm font-bold uppercase tracking-[0.06em]">
                        {panel.label}
                      </span>
                    </div>
                    {isActive && panel.mediaType === 'video' && (
                      <span className="font-mono text-[10px] text-[#F2B705]">
                        ▶ PLAY
                      </span>
                    )}
                  </div>

                  {isActive && (
                    <div>
                      <p className="font-display text-2xl font-bold tracking-[-0.02em]">
                        {panel.title}
                      </p>
                      <p className="mt-1 text-xs text-white/80">
                        {panel.subtitle}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </section>
  );
}
