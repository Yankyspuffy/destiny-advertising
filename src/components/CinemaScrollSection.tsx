'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  BriefChannel,
  CAMPAIGN_REEL_STOPS,
  CampaignReelStop,
} from '@/data/content';
import { useSmoothScroll } from './SmoothScrollProvider';

const FRAME_COUNT = 130;
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

function getFramePath(index: number): string {
  const num = Math.min(Math.max(index + 1, 1), FRAME_COUNT)
    .toString()
    .padStart(4, '0');
  return `/sequence/frame_${num}.webp`;
}

interface CinemaScrollSectionProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

export function CinemaScrollSection({ onOpenBrief }: CinemaScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array(FRAME_COUNT).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const frameCounterRef = useRef<HTMLSpanElement>(null);

  const [activeStop, setActiveStop] = useState(0);
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.25,
  });

  const drawFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.min(Math.max(targetIndex, 0), FRAME_COUNT - 1);
    let img = framesRef.current[clamped];

    // Fallback to nearest loaded frame if scrubbing ahead of preload
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const down = clamped - offset;
        const up = clamped + offset;
        if (down >= 0) {
          const candidate = framesRef.current[down];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            img = candidate;
            break;
          }
        }
        if (up < FRAME_COUNT) {
          const candidate = framesRef.current[up];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            img = candidate;
            break;
          }
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const canvasAspect = cw / ch;
    const imageAspect = iw / ih;

    let drawWidth = cw;
    let drawHeight = ch;
    let offsetX = 0;
    let offsetY = 0;

    // Cover-fit crop math
    if (canvasAspect > imageAspect) {
      drawWidth = cw;
      drawHeight = cw / imageAspect;
      offsetY = (ch - drawHeight) / 2;
    } else {
      drawHeight = ch;
      drawWidth = ch * imageAspect;
      offsetX = (cw - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Size canvas cleanly to viewport & DPR
  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.floor(window.innerWidth * dpr);
      const height = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      drawFrame(currentFrameRef.current);
    };

    syncSize();
    window.addEventListener('resize', syncSize, { passive: true });
    return () => window.removeEventListener('resize', syncSize);
  }, [drawFrame]);

  // Progressive image cache loader (first frame -> 4th-frame anchors -> remaining)
  useEffect(() => {
    let cancelled = false;

    const loadIndex = (idx: number) => {
      if (cancelled || framesRef.current[idx]) return;
      const img = new window.Image();
      img.decoding = 'async';
      img.src = getFramePath(idx);
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        if (idx === 0 || Math.abs(idx - currentFrameRef.current) <= 2) {
          drawFrame(currentFrameRef.current);
        }
      };
    };

    // Priority 1: first frame immediately
    loadIndex(0);

    // Priority 2: every 4th frame for instant coarse scrubbing
    for (let i = 4; i < FRAME_COUNT; i += 4) {
      loadIndex(i);
    }

    // Priority 3: fill in remaining frames
    const fillTimer = window.setTimeout(() => {
      for (let i = 1; i < FRAME_COUNT; i++) {
        if (i % 4 !== 0) loadIndex(i);
      }
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(fillTimer);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame]);

  // Scrub frame index smoothly via Framer Motion spring
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.min(Math.max(latest, 0), 1);
    const frameIndex = Math.min(
      Math.round(clamped * (FRAME_COUNT - 1)),
      FRAME_COUNT - 1
    );

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      if (frameCounterRef.current) {
        frameCounterRef.current.textContent = `FRAME ${(frameIndex + 1)
          .toString()
          .padStart(3, '0')} / ${FRAME_COUNT}`;
      }
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        drawFrame(frameIndex);
      });
    }
  });

  // Update active narrative stop cleanly without per-frame re-renders
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let next = 0;
    if (latest >= 0.83) next = 3;
    else if (latest >= 0.5) next = 2;
    else if (latest >= 0.17) next = 1;
    setActiveStop((prev) => (prev === next ? prev : next));
  });

  const jumpToStop = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const sectionTop = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (index / (CAMPAIGN_REEL_STOPS.length - 1)) * scrollable;
    scrollTo(targetY);
  };

  const handleStopAction = (stop: CampaignReelStop) => {
    if (stop.actionType === 'brief') {
      onOpenBrief(stop.preselectChannels);
      return;
    }
    if (stop.targetId) {
      scrollTo(`#${stop.targetId}`);
    }
  };

  const currentStop = CAMPAIGN_REEL_STOPS[activeStop];

  return (
    <section
      id="campaign-reel"
      ref={containerRef}
      className="relative h-[400vh] bg-[#06090F] border-t border-white/10"
      aria-label="Scroll-Scrubbed Cinema Sequence"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Scroll-Scrubbed Full-Bleed WebP Sequence Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full block bg-[#06090F]"
        />

        {/* Editorial Contrast Vignettes & Film Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left_center,rgba(6,9,15,0.88)_0%,rgba(6,9,15,0.52)_46%,rgba(6,9,15,0.22)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#06090F] via-[#06090F]/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute -inset-10 opacity-[0.045] mix-blend-overlay"
        />

        {/* HUD Overlay with Safe Spacing for 72px Navbar & Bottom Bar */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-24 pb-24 lg:px-10">
          {/* Top Row: Frame Counter & Architectural Metric Callout */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span
              ref={frameCounterRef}
              className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/75"
            >
              FRAME 001 / {FRAME_COUNT}
            </span>

            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#E5B94C]">
              {currentStop.metricValue} · {currentStop.metricLabel}
            </span>
          </div>

          {/* Center-Left Single-Active Narrative Block (Zero Overlapping Text) */}
          <div className="my-auto max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStop.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5B94C]">
                  {currentStop.eyebrow}
                </span>

                <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.75rem] leading-[0.98] tracking-[-0.025em] text-white">
                  {currentStop.title}
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
                  {currentStop.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-l border-[#E5B94C]/50 pl-4">
                  {currentStop.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-xs font-medium uppercase tracking-[0.14em] text-[#CBD5E1]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => handleStopAction(currentStop)}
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
            </AnimatePresence>
          </div>

          <div aria-hidden="true" className="h-1" />
        </div>

        {/* High-Contrast Bottom Progress Bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-[#06090F]/85 backdrop-blur-md border-t border-white/10">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-[2px] w-full origin-left bg-[#E5B94C]"
          />

          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-4 flex items-center justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 flex-1">
              {CAMPAIGN_REEL_STOPS.map((stop, idx) => {
                const isActive = activeStop === idx;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => jumpToStop(idx)}
                    className={`group flex items-baseline gap-2.5 text-left transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.2em] ${
                        isActive ? 'text-[#E5B94C]' : 'text-white/50 group-hover:text-[#E5B94C]'
                      }`}
                    >
                      {stop.stageNumber}
                    </span>
                    <span className="truncate text-[11px] font-semibold uppercase tracking-[0.2em]">
                      {stop.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('#case-studies')}
              className="hidden md:inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75 hover:text-[#E5B94C] transition-colors"
            >
              <span>SKIP TO WORK</span>
              <ArrowDown className="h-3 w-3 text-[#E5B94C]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
