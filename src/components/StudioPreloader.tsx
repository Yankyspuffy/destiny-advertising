'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface StudioPreloaderProps {
  onComplete: () => void;
}

const STORAGE_KEY = 'destiny_shutter_seen';

export function StudioPreloader({ onComplete }: StudioPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadySeen =
      typeof window !== 'undefined' &&
      window.sessionStorage.getItem(STORAGE_KEY) === '1';

    if (prefersReduced || alreadySeen) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
      setVisible(false);
      onComplete();
    }, 850);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="destiny-shutter"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#08111F]"
          aria-hidden="true"
        >
          <svg
            width="64"
            height="64"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Minimalist Brushed-Gold D Stroke Draw (0.5s) */}
            <motion.path
              d="M6 4V24"
              stroke="#C99E38"
              strokeWidth="2.4"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M10.5 5H14.5C19.8 5 23 8.8 23 14C23 19.2 19.8 23 14.5 23H10.5"
              stroke="#C99E38"
              strokeWidth="2.4"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
