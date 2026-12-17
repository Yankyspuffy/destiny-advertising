'use client';

import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const MARQUEE_TEXT =
  'TV · RADIO · OUT OF HOME · DIGITAL · BRANDING · STRATEGY · ';

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export function KineticMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 40) / 1000;
    let moveBy = directionFactor.current * 2.6 * dt;

    const vel = velocityFactor.get();
    if (vel < -0.05) {
      directionFactor.current = -1;
    } else if (vel > 0.05) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * Math.abs(vel) * 1.4 * dt;
    baseX.set(baseX.get() - moveBy);
  });

  return (
    <section
      aria-label="Destiny Advertising Disciplines Ticker"
      className="relative overflow-hidden border-y border-[#0A1628]/12 bg-[#F7F6F2] py-8 sm:py-11 text-[#0A1628]"
    >
      <motion.div
        style={{ x }}
        className="flex whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="font-sans font-extrabold uppercase text-4xl sm:text-6xl lg:text-8xl tracking-[-0.03em] leading-none pr-6 select-none"
          >
            {MARQUEE_TEXT.split('·').map((chunk, cIdx, arr) => (
              <React.Fragment key={cIdx}>
                <span>{chunk}</span>
                {cIdx < arr.length - 1 && (
                  <span className="text-[#E5B94C]">·</span>
                )}
              </React.Fragment>
            ))}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
