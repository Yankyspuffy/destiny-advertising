'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AGENCY_COPY, HERO_TRIPTYCH } from '@/data/content';

interface HeroManifestoProps {
  onOpenBrief: () => void;
}

const LINE_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroManifesto({ onOpenBrief }: HeroManifestoProps) {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start end', 'end start'],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const yCenter = useTransform(scrollYProgress, [0, 1], [8, -8]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-18, 24]);

  const manifestoWords = AGENCY_COPY.manifesto.split(' ');
  const lineOne = manifestoWords.slice(0, 6).join(' ');
  const lineTwo = manifestoWords.slice(6).join(' ');
  const opOne = useTransform(scrollYProgress, [0.05, 0.28], [0.25, 1]);
  const opTwo = useTransform(scrollYProgress, [0.18, 0.42], [0.2, 1]);

  return (
    <section id="top" className="w-full">
      {/* Part A: Stark White Swiss Poster Masthead */}
      <div className="bg-white border-b border-[#0C2142]/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display font-bold text-[#0C2142] tracking-[-0.045em] leading-[0.95] text-[clamp(3.1rem,8.2vw,7.6rem)]">
                {AGENCY_COPY.headlineLines.map((line, i) => {
                  const isLast = i === AGENCY_COPY.headlineLines.length - 1;
                  return (
                    <span
                      key={line}
                      className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
                    >
                      <motion.span
                        initial={{ y: '108%' }}
                        animate={{ y: '0%' }}
                        transition={{
                          duration: 0.78,
                          delay: 0.08 + i * 0.09,
                          ease: LINE_EASE,
                        }}
                        className="inline-block relative"
                      >
                        {line}
                        {isLast && (
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.65,
                              delay: 0.55,
                              ease: LINE_EASE,
                            }}
                            style={{ transformOrigin: 'left center' }}
                            className="absolute left-0 right-0 bottom-[0.06em] h-[0.1em] bg-[#BDBF32] -z-0"
                          />
                        )}
                      </motion.span>
                    </span>
                  );
                })}
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: LINE_EASE }}
              className="lg:col-span-4 lg:pb-3"
            >
              <p className="text-base md:text-[17px] leading-[1.6] text-[#0A0D12]/75 max-w-md">
                {AGENCY_COPY.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="inline-flex items-center gap-2.5 bg-[#0C2142] text-white hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors duration-200 px-6 h-12 text-sm font-semibold"
                >
                  <span>Make that Move</span>
                  <span aria-hidden="true">→</span>
                </button>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C2142] border-b-2 border-[#0C2142]/25 hover:border-[#BDBF32] pb-1 transition-colors"
                >
                  <span>Explore Work</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-[#0C2142]/55">
                Kilimani, Nairobi — East Africa
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Part B: Destiny Navy Manifesto & Real-Work Triptych */}
      <div
        ref={manifestoRef}
        className="bg-[#0C2142] text-white overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-20 pb-20 md:pt-28 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <h2 className="font-display font-bold tracking-[-0.035em] leading-[1.03] text-[clamp(2rem,4.6vw,4.1rem)] max-w-4xl">
                <motion.span style={{ opacity: opOne }} className="block">
                  {lineOne}
                </motion.span>
                <motion.span style={{ opacity: opTwo }} className="block mt-1">
                  {lineTwo}
                </motion.span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pt-2">
              <p className="text-[15px] leading-[1.68] text-white/75">
                {AGENCY_COPY.bio}
              </p>
              <div className="mt-7 pt-5 border-t border-[#BDBF32]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BDBF32]">
                  Our Ethos
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  {AGENCY_COPY.ethos}
                </p>
              </div>
            </div>
          </div>

          {/* Real-Work 3-Frame Triptych with differential parallax */}
          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {HERO_TRIPTYCH.map((item, idx) => {
              const parallaxY =
                idx === 0 ? yLeft : idx === 1 ? yCenter : yRight;
              return (
                <motion.figure
                  key={item.id}
                  style={{ y: parallaxY }}
                  className="group"
                >
                  <div
                    className="relative aspect-[4/3] w-full overflow-hidden border border-white/10"
                    style={
                      item.mode === 'poster'
                        ? { backgroundColor: item.bg }
                        : undefined
                    }
                  >
                    {item.mode === 'photo' ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover scale-[1.06] group-hover:scale-[1.1] transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                        />
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-white/12 pt-3">
                    <span className="font-display font-semibold text-base text-white">
                      {item.client}
                    </span>
                    <span className="text-xs text-white/60 text-right">
                      {item.caption}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
