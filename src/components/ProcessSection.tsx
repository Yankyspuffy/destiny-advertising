'use client';

import React from 'react';
import { PROCESS_STEPS } from '@/data/content';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] text-[#08111F]">
          How we work.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mt-16">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number}>
              <p className="font-mono text-xs text-[#C99E38] tracking-[0.06em]">
                {step.number} — {step.title}
              </p>
              <p className="mt-5 text-[15px] md:text-[17px] leading-[1.65] text-[#5E6673]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
