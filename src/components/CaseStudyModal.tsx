'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { CaseStudy } from '@/data/content';
import { CaseStudyVisual } from './CaseStudies';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onStartBrief: (channels: string[]) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function CaseStudyModal({
  study,
  onClose,
  onStartBrief,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${study.client} case study`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0D12]/60 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: EASE }}
            className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto border-l border-[#0C2142]/15 flex flex-col"
          >
            <div className="sticky top-0 z-10 bg-white border-b border-[#0C2142]/12 px-6 md:px-10 h-18 py-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]/60">
                Case Study — {study.region}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-10 h-10 border border-[#0C2142]/15 flex items-center justify-center text-[#0C2142] hover:bg-[#0C2142] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 md:p-10 flex-1 flex flex-col">
              <div className="border border-[#0C2142]/10">
                <CaseStudyVisual study={study} />
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]/60">
                  {study.disciplines}
                </p>
                <div className="mt-2 flex items-center justify-between gap-4 flex-wrap">
                  <h2 className="font-display text-3xl md:text-5xl font-bold tracking-[-0.04em] text-[#0C2142]">
                    {study.client}
                  </h2>
                  {study.logoUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={study.logoUrl}
                      alt={`${study.client} logo`}
                      className="h-7 md:h-9 w-auto object-contain shrink-0"
                    />
                  )}
                </div>
                <p className="mt-5 text-base md:text-[17px] leading-[1.7] text-[#0A0D12]/80">
                  {study.summary}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#0C2142]/12">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]/60 mb-3">
                  Channels &amp; Disciplines
                </p>
                <div className="flex flex-wrap gap-2">
                  {study.channels.map((ch) => (
                    <span
                      key={ch}
                      className="px-3.5 py-2 text-xs font-semibold border border-[#0C2142]/15 bg-[#F3F4F1] text-[#0C2142]"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-10">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartBrief(study.channels);
                  }}
                  className="w-full h-14 bg-[#0C2142] text-white hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors font-semibold text-sm flex items-center justify-between px-6"
                >
                  <span>Brief a Similar Campaign</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
