'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'view';

export function CustomCursor() {
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.45 });
  const cursorY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (target.closest('a, button, [role="button"], input, textarea')) {
        setVariant('pointer');
      } else {
        setVariant('default');
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY, visible]);

  const size = variant === 'view' ? 88 : variant === 'pointer' ? 42 : 10;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: cursorX,
        y: cursorY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:block -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className={`flex items-center justify-center rounded-full ${
          variant === 'view'
            ? 'bg-[#E5B94C] text-[#06090F] shadow-2xl'
            : variant === 'pointer'
            ? 'border border-[#E5B94C]/80 bg-[#E5B94C]/10 backdrop-blur-[1px]'
            : 'bg-[#E5B94C]'
        }`}
      >
        {variant === 'view' && (
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
            VIEW ↗
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
