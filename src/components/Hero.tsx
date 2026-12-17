'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BriefChannel, HERO_IMAGE_URL } from '@/data/content';
import { MagneticButton } from './MagneticButton';
import { useSmoothScroll } from './SmoothScrollProvider';

interface HeroProps {
  onOpenBrief: (channels?: BriefChannel[]) => void;
  ready?: boolean;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onOpenBrief, ready = true }: HeroProps) {
  const [nairobiTime, setNairobiTime] = useState<string>('--:--:--');
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Nairobi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const tick = () => setNairobiTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#06090F] pt-24 pb-8 sm:pb-10"
      aria-label="Destiny Advertising Hero"
    >
      {/* Full-Bleed High-Contrast Architectural Background */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={HERO_IMAGE_URL}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45 grayscale contrast-125 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06090F]/85 via-[#06090F]/55 to-[#06090F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_28%,rgba(229,185,76,0.16),transparent_55%)]" />
        <div className="film-grain pointer-events-none absolute -inset-10 opacity-[0.055] mix-blend-overlay" />
      </div>

      {/* Top Metadata Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.26em] text-[#94A3B8]"
        >
          <span className="text-[#E5B94C]">DESTINY ADVERTISING LIMITED</span>
          <span className="hidden sm:inline">STRATEGY · MEDIA · EXPERIENTIAL</span>
        </motion.div>
      </div>

      {/* Massive Viewport-Filling Editorial Display Headline */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 my-auto py-12">
        <h1 className="font-sans font-extrabold uppercase text-[clamp(3.3rem,8.5vw,8.5rem)] leading-[0.92] tracking-[-0.04em] text-white">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '105%' }}
              animate={ready ? { y: 0 } : { y: '105%' }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              className="block"
            >
              MAKE YOUR
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '105%' }}
              animate={ready ? { y: 0 } : { y: '105%' }}
              transition={{ duration: 0.9, delay: 0.12, ease: EDITORIAL_EASE }}
              className="block"
            >
              ADVERTISING MOVE<span className="text-[#E5B94C]">.</span>
            </motion.span>
          </span>
        </h1>
      </div>

      {/* Crisp 2-Column Bottom Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-white/15 pt-6"
        >
          {/* Left: Verbatim Subtext + Magnetic Primary CTA */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
              We help businesses co-create memorable experiences that scale their
              solutions to a wider audience.
            </p>

            <MagneticButton>
              <button
                type="button"
                onClick={() => onOpenBrief()}
                className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-none bg-[#E5B94C] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06090F] transition-colors hover:bg-[#F5D67B]"
              >
                <span>MAKE THAT MOVE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </MagneticButton>
          </div>

          {/* Right: Live Nairobi Clock, Origin & Scroll Cue */}
          <div className="lg:col-span-5 flex flex-wrap items-center justify-between lg:justify-end gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.22em]">
            <div className="flex items-center gap-3 text-white">
              <span className="h-1.5 w-1.5 bg-[#E5B94C]" />
              <span className="text-[#94A3B8]">NBO · EAT</span>
              <span className="tabular-nums text-white">{nairobiTime}</span>
            </div>

            <span className="text-[#94A3B8]">EST. NAIROBI</span>

            <button
              type="button"
              onClick={() => scrollTo('#campaign-reel')}
              className="group inline-flex items-center gap-2 text-white transition-colors hover:text-[#E5B94C]"
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#E5B94C] transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
