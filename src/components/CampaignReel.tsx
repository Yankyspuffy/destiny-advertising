'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  BriefChannel,
  CAMPAIGN_REEL_STOPS,
  CampaignReelStop,
} from '@/data/content';

interface CampaignReelProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

interface ReelSlideProps {
  stop: CampaignReelStop;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  isActive: boolean;
  onAction: (stop: CampaignReelStop) => void;
}

function ReelSlide({
  stop,
  index,
  total,
  scrollYProgress,
  isActive,
  onAction,
}: ReelSlideProps) {
  const step = 1 / (total - 1);
  const center = index * step;

  const opacityInput =
    index === 0
      ? [0, step * 0.65, step * 0.98]
      : index === total - 1
      ? [center - step * 0.95, center - step * 0.55, 1]
      : [center - step * 0.92, center - step * 0.52, center + step * 0.52, center + step * 0.92];

  const opacityOutput =
    index === 0
      ? [1, 1, 0]
      : index === total - 1
      ? [0, 1, 1]
      : [0, 1, 1, 0];

  const opacity = useTransform(scrollYProgress, opacityInput, opacityOutput);

  const scaleStart = Math.max(0, center - step);
  const scaleEnd = Math.min(1, center + step * 0.4);
  const imageScale = useTransform(scrollYProgress, [scaleStart, scaleEnd], [1.08, 1]);

  const textY = useTransform(
    scrollYProgress,
    [Math.max(0, center - step * 0.8), center, Math.min(1, center + step * 0.8)],
    [index === 0 ? 0 : 28, 0, index === total - 1 ? 0 : -24]
  );

  return (
    <motion.div
      style={{ opacity }}
      aria-hidden={!isActive}
      className={`absolute inset-0 flex items-center ${
        isActive ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'
      }`}
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 pt-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Split-Screen Editorial Typography */}
          <motion.div style={{ y: textY }} className="lg:col-span-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5B94C]">
              {stop.eyebrow}
            </span>

            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.0] tracking-[-0.025em] text-white">
              {stop.title}
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
              {stop.description}
            </p>

            {/* Clean Architectural Deliverables */}
            <ul className="mt-6 space-y-2 border-l border-[#E5B94C]/40 pl-4">
              {stop.deliverables.map((item) => (
                <li
                  key={item}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onAction(stop)}
                className="group relative inline-flex items-center gap-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5D67B] transition-colors hover:text-white"
              >
                <span>{stop.ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E5B94C]" />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-[#E5B94C]/60 transition-colors group-hover:bg-[#E5B94C]"
                />
              </button>
            </div>
          </motion.div>

          {/* Right: Large Framed Editorial Visual + Live Metric Callout */}
          <div className="lg:col-span-7">
            <div className="relative h-[38vh] sm:h-[48vh] lg:h-[62vh] w-full overflow-hidden border border-white/15 bg-[#0A0F1A]">
              <motion.div style={{ scale: imageScale }} className="relative h-full w-full">
                <Image
                  src={stop.imageUrl}
                  alt={stop.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center contrast-110 brightness-90"
                />
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06090F] via-[#06090F]/20 to-transparent"
              />

              {/* Architectural Metric Callout */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-t border-white/10 bg-[#06090F]/70 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#94A3B8]">
                    CAMPAIGN ARCHITECTURE
                  </p>
                  <p className="mt-1 font-sans text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#E5B94C]">
                    {stop.metricValue}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#E2E8F0] sm:text-right max-w-xs">
                  {stop.metricLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function CampaignReel({ onOpenBrief }: CampaignReelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStop, setActiveStop] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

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
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleStopAction = (stop: CampaignReelStop) => {
    if (stop.actionType === 'brief') {
      onOpenBrief(stop.preselectChannels);
      return;
    }
    if (stop.targetId) {
      const target = document.getElementById(stop.targetId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skipToWork = () => {
    const target = document.getElementById('case-studies');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="campaign-reel"
      ref={containerRef}
      className="relative h-[400vh] bg-[#06090F] border-t border-white/10"
      aria-label="Scroll-Driven Campaign Reel"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle Film Grain */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute -inset-10 opacity-[0.04] mix-blend-overlay"
        />

        {/* Layered Scroll-Driven Editorial Slides */}
        {CAMPAIGN_REEL_STOPS.map((stop, index) => (
          <ReelSlide
            key={stop.id}
            stop={stop}
            index={index}
            total={CAMPAIGN_REEL_STOPS.length}
            scrollYProgress={scrollYProgress}
            isActive={activeStop === index}
            onAction={handleStopAction}
          />
        ))}

        {/* High-Contrast Bottom Progress Bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-[#06090F]/80 backdrop-blur-md border-t border-white/10">
          {/* Continuous Gold Progress Line */}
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
              onClick={skipToWork}
              className="hidden md:inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-[#E5B94C] transition-colors"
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
