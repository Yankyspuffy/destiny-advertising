'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/content';
import { TextReveal } from './Reveal';
import { MagneticButton } from './MagneticButton';

interface ProcessSectionProps {
  onOpenBrief: () => void;
}

export function ProcessSection({ onOpenBrief }: ProcessSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="relative bg-[#0B101B] text-white py-24 sm:py-36 border-y border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <TextReveal>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#E5B94C]">
                03 — OUR 3-STEP PROCESS
              </span>
            </TextReveal>
            <TextReveal delay={0.08}>
              <h2 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-[-0.03em] text-white">
                From candid conversation to market launch
                <span className="text-[#E5B94C]">.</span>
              </h2>
            </TextReveal>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1
                )
              }
              aria-label="Previous process step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-none border border-white/15 bg-[#06090F] text-white hover:border-[#E5B94C] hover:text-[#E5B94C] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length)
              }
              aria-label="Next process step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-none border border-white/15 bg-[#06090F] text-white hover:border-[#E5B94C] hover:text-[#E5B94C] transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Horizontal Stepper Track */}
        <div className="mt-14 relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-0 left-0 right-0 h-px bg-white/10"
          >
            <div
              className="h-full bg-[#E5B94C] transition-all duration-500"
              style={{
                width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%`,
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group text-left border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#E5B94C] bg-[#06090F]'
                      : 'border-white/10 bg-[#06090F]/55 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.2em] ${
                        isActive || isCompleted ? 'text-[#E5B94C]' : 'text-[#64748B]'
                      }`}
                    >
                      STAGE {step.number}
                    </span>
                    <span
                      className={`h-2 w-2 transition-colors ${
                        isActive
                          ? 'bg-[#E5B94C]'
                          : isCompleted
                          ? 'bg-[#E5B94C]/50'
                          : 'bg-white/15'
                      }`}
                    />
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
        <div className="mt-8 border border-[#E5B94C]/30 bg-[#06090F] p-7 sm:p-10">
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
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5B94C]">
                  {currentStep.number}. {currentStep.title} —{' '}
                  {currentStep.clientTouchpoint}
                </span>
                <h4 className="mt-4 font-serif text-3xl sm:text-4xl leading-snug text-white">
                  &ldquo;{currentStep.description}&rdquo;
                </h4>
                <div className="mt-7">
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={onOpenBrief}
                      className="inline-flex items-center gap-3 rounded-none bg-[#E5B94C] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#06090F] hover:bg-[#F5D67B] transition-colors"
                    >
                      <span>Begin Stage 01: Your Brief</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </MagneticButton>
                </div>
              </div>

              <div className="lg:col-span-5 border border-white/10 bg-[#0B101B] p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#94A3B8]">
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
