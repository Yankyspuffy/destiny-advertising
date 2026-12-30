'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Magnetic } from './Magnetic';
import { ShowreelModal } from './ShowreelModal';

interface EditorialHeroProps {
  onOpenBrief: (channels?: string[]) => void;
  ready?: boolean;
}

interface HeroSlide {
  id: string;
  index: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  mediaAlt?: string;
  channels?: string[];
}

const SLIDE_DURATION_MS = 6500;
const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'agency',
    index: '01',
    tabLabel: 'The Agency',
    eyebrow: "NAIROBI'S FULL-SERVICE ADVERTISING AGENCY",
    headline: 'Make your advertising move.',
    subcopy:
      'We help businesses co-create memorable experiences that scale their solutions to a wider audience.',
    mediaType: 'video',
    mediaSrc: '/showreel.mp4',
  },
  {
    id: 'sun-king',
    index: '02',
    tabLabel: 'Sun King',
    eyebrow: 'SUN KING · OUT OF HOME, ROADSHOWS & BRANDING',
    headline: 'Powering brand recall across every county.',
    subcopy:
      'Strategic outdoor placements, billboards, and high-energy roadshows built for unmistakable rural and urban visibility.',
    mediaType: 'image',
    mediaSrc:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=85',
    mediaAlt: 'Golden-hour solar energy array representing Sun King campaign reach',
    channels: ['Out of Home & On Ground', 'Branding'],
  },
  {
    id: 'eabl',
    index: '03',
    tabLabel: 'EABL',
    eyebrow: 'EABL · NATIONAL TV, RADIO & MEDIA BUYING',
    headline: 'Commanding screens and airwaves nationwide.',
    subcopy:
      'Cross-platform TV and radio media buying blending sharp creative with maximum consumer reach.',
    mediaType: 'image',
    mediaSrc:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2000&q=85',
    mediaAlt: 'Warm editorial lifestyle and hospitality environment for EABL',
    channels: ['TV Advertising', 'Radio Advertising'],
  },
  {
    id: 'kenya-homes-expo',
    index: '04',
    tabLabel: 'Kenya Homes Expo',
    eyebrow: 'KENYA HOMES EXPO · BILLBOARDS, TV & ACTIVATIONS',
    headline: 'Turning flagship events into packed venues.',
    subcopy:
      'Multi-layered billboard, radio, digital, and on-ground campaigns engineered to drive massive attendance.',
    mediaType: 'image',
    mediaSrc:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
    mediaAlt: 'Modern architectural twilight residence for Kenya Homes Expo',
    channels: ['Out of Home & On Ground', 'TV Advertising', 'Branding'],
  },
];

export function EditorialHero({
  onOpenBrief,
  ready = true,
}: EditorialHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);

  const progressFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  const activeSlide = HERO_SLIDES[activeIndex];
  const pauseAutoAdvance = isPaused || showreelOpen;

  // Reset progress bar smoothly whenever activeIndex changes
  useEffect(() => {
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    progressFillRefs.current.forEach((el, idx) => {
      if (el) el.style.width = idx === activeIndex ? '0%' : '0%';
    });
  }, [activeIndex]);

  // Smooth RAF auto-advance with true pause-on-hover and zero 60fps React re-renders
  useEffect(() => {
    if (!ready) return;
    let rafId = 0;

    const tick = (now: number) => {
      if (pauseAutoAdvance) {
        lastFrameRef.current = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }

      const delta = Math.min(now - lastFrameRef.current, 100);
      lastFrameRef.current = now;
      elapsedRef.current += delta;

      const pct = Math.min((elapsedRef.current / SLIDE_DURATION_MS) * 100, 100);
      const bar = progressFillRefs.current[activeIndex];
      if (bar) {
        bar.style.width = `${pct}%`;
      }

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeIndex, pauseAutoAdvance, ready]);

  const handleSelectSlide = (idx: number) => {
    setActiveIndex(idx);
  };

  return (
    <section
      id="top"
      aria-label="Destiny Advertising Campaign Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[700px] h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0B1F3A] text-white"
    >
      {/* Full-Bleed Animated Background Layer */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="absolute inset-0 overflow-hidden bg-[#0B1F3A]"
        >
          {activeSlide.mediaType === 'video' ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              src={activeSlide.mediaSrc}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <motion.img
              src={activeSlide.mediaSrc}
              alt={activeSlide.mediaAlt ?? ''}
              initial={{ scale: 1.0 }}
              animate={{ scale: 1.08 }}
              transition={{ duration: SLIDE_DURATION_MS / 1000 + 0.8, ease: 'linear' }}
              className="h-full w-full object-cover object-center"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Rich Deep-Navy Cinematic Gradient Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/45 to-[#0B1F3A]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/85 via-[#0B1F3A]/35 to-transparent"
      />

      {/* Lower-Left Anchored Campaign Typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 md:px-12 pb-10 md:pb-14 pt-28">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.42, ease: HERO_EASE }}
            >
              <p className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#F2B705]">
                {activeSlide.eyebrow}
              </p>

              <div className="overflow-hidden pb-2 mt-4">
                <h1 className="text-[clamp(2.75rem,5.8vw,5.25rem)] font-bold tracking-[-0.03em] leading-[1.03] text-white">
                  {activeSlide.headline.endsWith('.') ? (
                    <>
                      {activeSlide.headline.slice(0, -1)}
                      <span className="text-[#F2B705]">.</span>
                    </>
                  ) : (
                    activeSlide.headline
                  )}
                </h1>
              </div>

              <p className="mt-4 max-w-xl text-base md:text-lg leading-relaxed text-white/80">
                {activeSlide.subcopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => onOpenBrief(activeSlide.channels)}
                    className="inline-flex items-center gap-2 bg-[#F2B705] text-[#0B1F3A] hover:bg-white px-7 py-3.5 font-semibold text-sm transition-colors"
                  >
                    <span>Make that Move</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="inline-flex items-center gap-2 border border-white/30 text-white hover:border-[#F2B705] hover:text-[#F2B705] px-6 py-3.5 text-sm font-medium transition-colors"
                >
                  <span aria-hidden="true" className="text-[11px]">
                    ▶
                  </span>
                  <span>Watch Agency Reel</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Interactive 4-Column Campaign Switcher Rail */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#0B1F3A]/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1380px] grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSelectSlide(idx)}
                className={`relative px-5 md:px-7 py-4 md:py-5 text-left transition-colors ${
                  isActive
                    ? 'bg-white/[0.04]'
                    : 'hover:bg-white/[0.03]'
                }`}
              >
                {/* Animated #F2B705 Gold Top-Border Progress Line */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-transparent overflow-hidden"
                >
                  <span
                    ref={(el) => {
                      progressFillRefs.current[idx] = el;
                    }}
                    className={`block h-full bg-[#F2B705] ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ width: '0%' }}
                  />
                </span>

                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`font-mono text-xs font-medium tracking-[0.08em] ${
                      isActive ? 'text-[#F2B705]' : 'text-white/45'
                    }`}
                  >
                    {slide.index}
                  </span>
                  <span
                    className={`truncate text-xs sm:text-sm tracking-[-0.01em] transition-colors ${
                      isActive
                        ? 'font-semibold text-white'
                        : 'font-medium text-white/60 hover:text-white/85'
                    }`}
                  >
                    {slide.tabLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Cinema Showreel Lightbox */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </section>
  );
}
