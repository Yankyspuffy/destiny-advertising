'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HERO_CINEMA_IMAGE, PRESTIGE_CLIENTS } from '@/data/content';

interface EditorialHeroProps {
  onOpenBrief: () => void;
}

const QUIET_EASE = [0.22, 1, 0.36, 1] as const;

export function EditorialHero({ onOpenBrief }: EditorialHeroProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const clipPath = useTransform(
    scrollY,
    [0, 450],
    ['inset(0% 5% 0% 5%)', 'inset(0% 0% 0% 0%)']
  );

  const { scrollYProgress: frameProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(frameProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      id="top"
      aria-label="Destiny Advertising Introduction"
    >
      {/* 1. Composed Typographic Masthead */}
      <div className="mx-auto max-w-[1380px] px-6 md:px-12 pt-28 md:pt-36 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(2.8rem,6.4vw,5.75rem)] font-medium tracking-[-0.04em] leading-[0.98] text-[#08111F]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, ease: QUIET_EASE }}
                  className="block"
                >
                  Make your
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.09, ease: QUIET_EASE }}
                  className="block"
                >
                  advertising move<span className="text-[#C99E38]">.</span>
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: QUIET_EASE }}
            className="lg:col-span-4"
          >
            <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#5E6673] font-normal max-w-sm">
              We help businesses co-create memorable experiences that scale their
              solutions to a wider audience.
            </p>

            <button
              type="button"
              onClick={onOpenBrief}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#08111F] border-b border-[#08111F]/30 pb-1 hover:border-[#08111F] transition-colors"
            >
              <span>Make that move</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* 2. Scroll-Expanding Cinema Frame */}
      <div ref={frameRef} className="w-full">
        <motion.div
          style={{ clipPath }}
          className="relative h-[56vh] md:h-[76vh] w-full overflow-hidden bg-[#08111F]"
        >
          <motion.div
            style={{ y: imageY }}
            className="relative -top-[8%] h-[116%] w-full will-change-transform"
          >
            <Image
              src={HERO_CINEMA_IMAGE}
              alt="Architectural Nairobi skyline atmosphere"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center brightness-[0.82] contrast-[1.06]"
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08111F]/65 to-transparent"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-5 px-6 md:px-12 flex items-center justify-between text-xs text-white/75 tracking-wide">
            <span>Nairobi, Kenya — Strategy, Media &amp; Experiential</span>
            <span className="inline-flex items-center gap-1">
              <span>Scroll</span>
              <ArrowDown className="h-3 w-3" />
            </span>
          </div>
        </motion.div>
      </div>

      {/* 3. Quiet Prestige Client Strip */}
      <div className="mx-auto max-w-[1380px] px-6 md:px-12 py-14 md:py-16 border-b border-[#08111F]/10">
        <p className="text-xs text-[#5E6673] mb-6">
          Trusted by category leaders across East Africa
        </p>

        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
          {PRESTIGE_CLIENTS.map((client) => (
            <span
              key={client}
              className="text-lg md:text-xl font-medium tracking-[-0.02em] text-[#08111F]/80"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
