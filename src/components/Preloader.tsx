'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DestinyLogo } from './DestinyLogo';
import { useSmoothScroll } from './SmoothScrollProvider';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    stop();
    const duration = 950;
    const startTime = performance.now();
    let rafId = 0;

    const update = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic progress
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      setProgress(val);

      if (t < 1) {
        rafId = window.requestAnimationFrame(update);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          start();
          onComplete();
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(update);

    return () => {
      window.cancelAnimationFrame(rafId);
      start();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatted = progress.toString().padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="destiny-preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#06090F] px-6 py-8 sm:px-10 sm:py-10 text-white"
          aria-label="Loading Destiny Advertising"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <DestinyLogo variant="dark" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#94A3B8]">
              NAIROBI · KENYA
            </span>
          </div>

          {/* Center Minimalist Line */}
          <div className="mx-auto w-full max-w-7xl">
            <div className="h-px w-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#E5B94C] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom Counter */}
          <div className="flex items-end justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#E5B94C]">
              MAKE YOUR ADVERTISING MOVE
            </span>
            <span className="font-sans font-extrabold tabular-nums text-6xl sm:text-8xl tracking-[-0.04em] leading-none text-white">
              {formatted}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
