'use client';

import React from 'react';
import { PROCESS_STEPS } from '@/data/content';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#F4F1EA] text-[#0E0E10] py-20 md:py-28 border-t border-[#0E0E10]/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0E0E10]/60">
            03 / PROCESS
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#0E0E10]">
            Three clear{' '}
            <span className="font-serif italic font-normal">stages</span>
            <span className="text-[#F2B705]">.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-y border-[#0E0E10]/14 divide-y md:divide-y-0 md:divide-x divide-[#0E0E10]/14">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="p-7 md:p-10 hover:bg-white/70 transition-colors"
            >
              <span className="font-mono text-4xl font-semibold text-[#F2B705]">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-[#0E0E10]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0E0E10]/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
