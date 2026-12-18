'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Magnetic } from './Magnetic';
import { ClientMarquee } from './ClientMarquee';
import { ShowreelModal } from './ShowreelModal';

interface EditorialHeroProps {
  onOpenBrief: () => void;
  ready?: boolean;
}

const QUIET_EASE = [0.22, 1, 0.36, 1] as const;

export function EditorialHero({
  onOpenBrief,
  ready = true,
}: EditorialHeroProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [reelHover, setReelHover] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);

  // Scroll-expanding cinema frame + subtle inner parallax
  const { scrollY } = useScroll();
  const scrollClipPath = useTransform(
    scrollY,
    [0, 450],
    ['inset(0% 5% 0% 5%)', 'inset(0% 0% 0% 0%)']
  );

  const { scrollYProgress: frameProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const videoY = useTransform(frameProgress, [0, 1], ['-5%', '5%']);

  // Custom "▶ PLAY REEL" cursor inside showreel frame
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cursorX = useSpring(rawX, { stiffness: 260, damping: 28 });
  const cursorY = useSpring(rawY, { stiffness: 260, damping: 28 });

  const handleReelMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  return (
    <section id="top" aria-label="Destiny Advertising Introduction">
      {/* 1. Composed Typographic Masthead */}
      <div className="mx-auto max-w-[1380px] px-6 md:px-12 pt-28 md:pt-36 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(2.8rem,6.4vw,5.75rem)] font-medium tracking-[-0.04em] leading-[1.04] text-[#08111F]">
              <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={ready ? { y: 0 } : { y: '105%' }}
                  transition={{ duration: 0.85, ease: QUIET_EASE }}
                  className="block"
                >
                  Make your
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={ready ? { y: 0 } : { y: '105%' }}
                  transition={{ duration: 0.85, delay: 0.09, ease: QUIET_EASE }}
                  className="block"
                >
                  advertising{' '}
                  <span className="font-serif italic font-normal tracking-[-0.01em] text-[#08111F]">
                    move
                  </span>
                  <motion.span
                    animate={
                      ready
                        ? { opacity: [1, 0.5, 1], scale: [1, 1.08, 1] }
                        : undefined
                    }
                    transition={{
                      duration: 3.4,
                      delay: 1.0,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="inline-block text-[#C99E38] origin-bottom"
                  >
                    .
                  </motion.span>
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.8, delay: 0.18, ease: QUIET_EASE }}
            className="lg:col-span-4"
          >
            <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#5E6673] font-normal max-w-sm">
              We help businesses co-create memorable experiences that scale their
              solutions to a wider audience.
            </p>

            <div className="mt-6">
              <Magnetic>
                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#08111F] border-b border-[#08111F]/30 pb-1 hover:border-[#08111F] transition-colors"
                >
                  <span>Make that move</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2. Living Showreel Stage + Scroll-Expanding Frame */}
      <div ref={frameRef} className="w-full">
        <motion.div style={{ clipPath: scrollClipPath }} className="w-full">
          <motion.div
            initial={{ clipPath: 'inset(10% 14% 10% 14%)' }}
            animate={
              ready
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { clipPath: 'inset(10% 14% 10% 14%)' }
            }
            transition={{ duration: 0.95, ease: QUIET_EASE }}
            onMouseEnter={() => setReelHover(true)}
            onMouseLeave={() => setReelHover(false)}
            onMouseMove={handleReelMouseMove}
            onClick={() => setShowreelOpen(true)}
            role="button"
            tabIndex={0}
            aria-label="Play Destiny Advertising Showreel"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setShowreelOpen(true);
              }
            }}
            className="relative h-[56vh] md:h-[76vh] w-full overflow-hidden bg-[#08111F] lg:cursor-none"
          >
            <motion.div
              initial={{ scale: 1.12 }}
              animate={ready ? { scale: 1 } : { scale: 1.12 }}
              transition={{ duration: 1.1, ease: QUIET_EASE }}
              style={{ y: videoY }}
              className="relative -top-[6%] h-[112%] w-full will-change-transform"
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                src="/showreel.mp4"
                className="w-full h-full object-cover brightness-[0.88] contrast-[1.05]"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08111F]/65 to-transparent"
            />

            {/* Whisper-Quiet Corner Captions */}
            <div className="pointer-events-none absolute inset-x-0 bottom-5 px-6 md:px-12 flex items-center justify-between text-xs text-white/75 tracking-wide">
              <span>Nairobi, Kenya — Strategy, Media &amp; Experiential</span>
              <span className="inline-flex items-center gap-1">
                <span>Scroll</span>
                <ArrowDown className="h-3 w-3" />
              </span>
            </div>

            {/* Custom 96px "▶ PLAY REEL" Cursor (Desktop Only) */}
            <motion.div
              aria-hidden="true"
              style={{ x: cursorX, y: cursorY }}
              animate={{
                opacity: reelHover ? 1 : 0,
                scale: reelHover ? 1 : 0.72,
              }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none hidden lg:flex fixed-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full bg-[#C99E38] text-[#08111F] items-center justify-center shadow-2xl z-20"
            >
              <span className="text-[10px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
                ▶ PLAY REEL
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* 3. Dissolving Infinite Real-Client Marquee */}
      <ClientMarquee />

      {/* Fullscreen Cinema Showreel Lightbox */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </section>
  );
}
