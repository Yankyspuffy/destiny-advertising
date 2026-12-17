'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { BriefChannel, DIORAMA_STOPS } from '@/data/content';

const DioramaCanvas = dynamic(() => import('./DioramaCanvas'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[#07101E] bg-architectural-grid flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 rounded-full border-2 border-[#E5B94C]/30 border-t-[#E5B94C] animate-spin" />
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#94A3B8]">
          Initializing 3D World
        </span>
      </div>
    </div>
  ),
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
        {/* Three.js Procedural 3D World */}
        <div className="absolute inset-0">
          <DioramaCanvas scrollProgressRef={scrollProgressRef} isPaused={isPaused} />
        </div>

        {/* Subtle Vignette for Editorial Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07101E]/85 via-[#07101E]/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#07101E] via-[#07101E]/55 to-transparent"
        />

        {/* HUD Overlay */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-24 pb-8 lg:px-10">
          {/* Top Row: Narrative Card (Top-Left) + Controls (Top-Right) */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            {/* Top-Left Dynamic Narrative Card */}
            <div className="pointer-events-auto max-w-xl">
              <AnimatePresence mode="wait">
                {activeStop === 0 ? (
                  <motion.div
                    key="stop-0"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.38, ease: 'easeOut' }}
                    className="rounded-2xl border border-white/10 bg-[#07101E]/65 p-6 sm:p-8 backdrop-blur-xl shadow-2xl"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-6 items-center rounded-full border border-[#E5B94C]/40 bg-[#E5B94C]/10 px-3 text-[11px] font-semibold tracking-[0.2em] text-[#F5D67B]">
                        01 · THE BRIEF
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#94A3B8]">
                        Nairobi, Kenya
                      </span>
                    </div>

                    <h1 className="mt-5 font-serif text-4xl sm:text-6xl leading-[1.02] tracking-tight text-white">
                      Make your advertising{' '}
                      <span className="italic text-[#E5B94C]">move</span> with us.
                    </h1>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                      {currentStop.description}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={handleStopAction}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#E5B94C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#07101E] transition-all hover:bg-[#F5D67B] hover:shadow-gold active:scale-[0.98]"
                      >
                        <span>{currentStop.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => jumpToStop(1)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-[#E5B94C]/50 hover:text-[#F5D67B]"
                      >
                        <span>Scroll to Tour</span>
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`stop-${currentStop.id}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="rounded-2xl border border-[#E5B94C]/25 bg-[#07101E]/75 p-6 sm:p-7 backdrop-blur-xl shadow-2xl"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E5B94C]">
                        <span>{currentStop.stageNumber}</span>
                        <span className="h-px w-6 bg-[#E5B94C]/50" />
                        <span>{currentStop.label}</span>
                      </span>
                      <span className="text-[11px] font-medium text-[#94A3B8]">
                        {currentStop.stageNumber} / 04
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-3xl sm:text-4xl leading-tight text-white">
                      {currentStop.title}
                    </h2>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                      {currentStop.description}
                    </p>

                    <div className="mt-6 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={handleStopAction}
                        className="inline-flex items-center gap-2 rounded-full border border-[#E5B94C]/60 bg-[#E5B94C]/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5D67B] transition-all hover:bg-[#E5B94C] hover:text-[#07101E]"
                      >
                        <span>{currentStop.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Top-Right Minimalist HUD Controls */}
            <div className="pointer-events-auto flex items-center gap-2.5 self-start">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play ambient camera motion' : 'Pause ambient camera motion'}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07101E]/75 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors hover:border-[#E5B94C]/60 hover:text-[#F5D67B]"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3 text-[#E5B94C]" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-[#E5B94C]" />
                    <span>Pause</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={skipTour}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07101E]/75 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#CBD5E1] backdrop-blur-md transition-colors hover:border-[#E5B94C]/60 hover:text-white"
              >
                <span>Skip Tour</span>
                <ArrowDown className="h-3 w-3 text-[#E5B94C]" />
              </button>
            </div>
          </div>

          {/* Bottom Interactive 4-Stage Progress Rail */}
          <div className="pointer-events-auto">
            <div className="rounded-2xl border border-white/10 bg-[#07101E]/75 p-3 sm:p-4 backdrop-blur-xl">
              {/* Continuous Progress Hairline */}
              <div className="mb-3 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  ref={progressBarRef}
                  className="h-full bg-gradient-to-r from-[#E5B94C] to-[#F5D67B] transition-[width] duration-75"
                  style={{ width: '0%' }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DIORAMA_STOPS.map((stop, idx) => {
                  const isActive = activeStop === idx;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => jumpToStop(idx)}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-left transition-all ${
                        isActive
                          ? 'bg-[#E5B94C]/15 border border-[#E5B94C]/40'
                          : 'border border-transparent hover:bg-white/5'
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold tracking-widest ${
                          isActive ? 'text-[#F5D67B]' : 'text-[#64748B] group-hover:text-[#94A3B8]'
                        }`}
                      >
                        {stop.stageNumber}
                      </span>
                      <span
                        className={`truncate text-[11px] font-medium uppercase tracking-[0.14em] ${
                          isActive ? 'text-white' : 'text-[#94A3B8] group-hover:text-white'
                        }`}
                      >
                        {stop.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
