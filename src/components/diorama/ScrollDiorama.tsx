'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BriefChannel, DIORAMA_STOPS } from '@/data/content';

const DioramaCanvas = dynamic(() => import('./DioramaCanvas'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#07101E]" />,
});

interface ScrollDioramaProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

export function ScrollDiorama({ onOpenBrief }: ScrollDioramaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeStop, setActiveStop] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      scrollProgressRef.current = progress;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress * 100}%`;
      }

      let nextStop = 0;
      if (progress >= 0.835) nextStop = 3;
      else if (progress >= 0.5) nextStop = 2;
      else if (progress >= 0.165) nextStop = 1;

      setActiveStop((prev) => (prev === nextStop ? prev : nextStop));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const jumpToStop = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const sectionTop = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (index / (DIORAMA_STOPS.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const skipTour = () => {
    const target = document.getElementById('case-studies');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentStop = DIORAMA_STOPS[activeStop];

  const handleStopAction = () => {
    if (currentStop.actionType === 'brief') {
      onOpenBrief(currentStop.preselectChannels);
      return;
    }
    if (currentStop.targetId) {
      const target = document.getElementById(currentStop.targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[400vh] bg-[#07101E]"
      aria-label="Interactive 3D Agency Tour"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-Bleed 3D World */}
        <div className="absolute inset-0">
          <DioramaCanvas scrollProgressRef={scrollProgressRef} isPaused={isPaused} />
        </div>

        {/* Subtle Edge-less Left Radial Vignette for Editorial Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left_center,rgba(7,16,30,0.82)_0%,rgba(7,16,30,0.38)_44%,transparent_76%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07101E] via-[#07101E]/45 to-transparent"
        />

        {/* Editorial HUD Overlay */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-28 pb-7 lg:px-10">
          {/* Top-Right Minimal Hairline Controls */}
          <div className="flex justify-end">
            <div className="pointer-events-auto inline-flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.22em]">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play ambient camera motion' : 'Pause ambient camera motion'}
                className="text-white/75 transition-colors hover:text-[#E5B94C]"
              >
                {isPaused ? 'PLAY' : 'PAUSE'}
              </button>
              <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
              <button
                type="button"
                onClick={skipTour}
                className="inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white"
              >
                <span>SKIP TOUR</span>
                <ArrowDown className="h-3 w-3 text-[#E5B94C]" />
              </button>
            </div>
          </div>

          {/* Left-Aligned Floating Typography (No Card, No Border, No Backdrop Box) */}
          <div className="pointer-events-auto max-w-xl my-auto">
            <AnimatePresence mode="wait">
              {activeStop === 0 ? (
                <motion.div
                  key="stop-0"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.26em]">
                    <span className="font-mono text-[#E5B94C]">01 — THE BRIEF</span>
                    <span className="text-white/35">/</span>
                    <span className="text-[#94A3B8]">NAIROBI, KENYA</span>
                  </div>

                  <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-[4.6rem] tracking-[-0.03em] leading-[0.98] text-white">
                    Make your advertising move with us
                    <span className="text-[#E5B94C]">.</span>
                  </h1>

                  <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                    {currentStop.description}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-7">
                    <button
                      type="button"
                      onClick={handleStopAction}
                      className="inline-flex items-center gap-3 rounded-none bg-[#E5B94C] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#07101E] transition-colors hover:bg-[#F5D67B]"
                    >
                      <span>{currentStop.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => jumpToStop(1)}
                      className="group relative inline-flex items-center gap-2 pb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
                    >
                      <span>Scroll to Tour</span>
                      <ArrowDown className="h-3.5 w-3.5 text-[#E5B94C]" />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px bg-white/30 transition-all duration-300 group-hover:bg-[#E5B94C]"
                      />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`stop-${currentStop.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.36, ease: 'easeOut' }}
                >
                  <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.26em]">
                    <span className="font-mono text-[#E5B94C]">
                      {currentStop.stageNumber} — {currentStop.label}
                    </span>
                  </div>

                  <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.98] text-white">
                    {currentStop.title}
                    <span className="text-[#E5B94C]">.</span>
                  </h2>

                  <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                    {currentStop.description}
                  </p>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={handleStopAction}
                      className="group relative inline-flex items-center gap-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5D67B] transition-colors hover:text-white"
                    >
                      <span>{currentStop.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#E5B94C]" />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px bg-[#E5B94C]/60 transition-colors group-hover:bg-[#E5B94C]"
                      />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Minimal Stage Labels Above Bottom 1px Progress Line */}
          <div className="pointer-events-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
              {DIORAMA_STOPS.map((stop, idx) => {
                const isActive = activeStop === idx;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => jumpToStop(idx)}
                    className={`group flex items-baseline gap-2.5 text-left transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-35 hover:opacity-80'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tracking-[0.2em] ${
                        isActive ? 'text-[#E5B94C]' : 'text-white/70'
                      }`}
                    >
                      {stop.stageNumber}
                    </span>
                    <span className="truncate text-[11px] font-medium uppercase tracking-[0.2em] text-white">
                      {stop.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Razor-Thin 1px Full-Width Progress Bar Pinned to Bottom Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-white/15"
        >
          <div
            ref={progressBarRef}
            className="h-full bg-[#E5B94C] transition-[width] duration-75"
            style={{ width: '0%' }}
          />
        </div>
      </div>
    </section>
  );
}
