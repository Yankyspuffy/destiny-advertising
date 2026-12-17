'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/content';

interface ProcessSectionProps {
  onOpenBrief: () => void;
}

export function ProcessSection({ onOpenBrief }: ProcessSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="relative bg-[#0E1B30] text-white py-24 sm:py-32 border-y border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
              <span className="h-px w-8 bg-[#E5B94C]" />
              Our 3-Step Process
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.04] tracking-tight text-white">
              From candid conversation to{' '}
              <span className="italic text-[#E5B94C]">market launch</span>.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1
                )
              }
              aria-label="Previous process step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07101E] text-white hover:border-[#E5B94C] hover:text-[#E5B94C] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length)
              }
              aria-label="Next process step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07101E] text-white hover:border-[#E5B94C] hover:text-[#E5B94C] transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Horizontal Stepper Track */}
        <div className="mt-14 relative">
          {/* Desktop Connecting Progress Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 left-0 right-0 h-px bg-white/10"
          >
            <div
              className="h-full bg-gradient-to-r from-[#E5B94C] to-[#F5D67B] transition-all duration-500"
              style={{
                width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%`,
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group text-left rounded-2xl border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#E5B94C] bg-[#07101E] shadow-gold-sm'
                      : 'border-white/10 bg-[#07101E]/55 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold tracking-widest transition-colors ${
                        isActive
                          ? 'bg-[#E5B94C] text-[#07101E]'
                          : isCompleted
                          ? 'border border-[#E5B94C] text-[#E5B94C]'
                          : 'border border-white/15 text-[#94A3B8]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#94A3B8]">
                      Stage {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-3xl text-white group-hover:text-[#F5D67B] transition-colors">
                    {step.number}. {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#94A3B8] line-clamp-2">
                    {step.headline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Spotlight Panel */}
        <div className="mt-8 rounded-3xl border border-[#E5B94C]/30 bg-[#07101E] p-7 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5B94C]">
                  {currentStep.number}. {currentStep.title} —{' '}
                  {currentStep.clientTouchpoint}
                </span>
                <h4 className="mt-4 font-serif text-3xl sm:text-4xl leading-snug text-white">
                  &ldquo;{currentStep.description}&rdquo;
                </h4>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={onOpenBrief}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E5B94C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#07101E] hover:bg-[#F5D67B] transition-colors"
                  >
                    <span>Begin Stage 01: Your Brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0E1B30]/75 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#94A3B8]">
                  Key Stage Deliverables
                </p>
                <ul className="mt-4 space-y-3.5">
                  {currentStep.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5B94C] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
