'use client';

import React from 'react';
import { PROCESS_STEPS } from '@/data/content';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#F6F5F0] text-[#0A1628] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#525E70]">
            03 / HOW WE MOVE
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.96] text-[#0A1628]">
            From raw brief to national execution
            <span className="text-[#D4A73C]">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#0A1628]/15 divide-y md:divide-y-0 md:divide-x divide-[#0A1628]/15 mt-10">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="hover:bg-white transition-colors p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-4xl md:text-5xl font-semibold tracking-[-0.04em] text-[#D4A73C]">
                  {step.number}
                </span>
                <h3 className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0A1628]">
                  {step.number} / {step.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#525E70]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
