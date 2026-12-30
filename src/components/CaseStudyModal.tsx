'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { CaseStudy } from '@/data/content';
import { useSmoothScroll } from './SmoothScrollProvider';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onStartSimilar: (channels: string[]) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onStartSimilar,
}: CaseStudyModalProps) {
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(Boolean(study));
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setLocked(false);
    };
  }, [study, onClose, setLocked]);

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E0E10]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-[#F4F1EA] text-[#0E0E10] p-7 sm:p-11 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#0E0E10]/12">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0E0E10]/60">
                  {study.region}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0E0E10]"
                >
                  {study.client}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#0E0E10]/20 text-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#F4F1EA] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-7 relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E10]">
              <Image
                src={study.imageUrl}
                alt={study.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 576px"
                className="object-cover object-center"
              />
            </div>

            <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8860B]">
              {study.disciplines}
            </p>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0E0E10]/85">
              {study.summary}
            </p>

            <div className="mt-8 pt-6 border-t border-[#0E0E10]/12">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0E0E10]/60 mb-3">
                Channels Deployed
              </p>
              <div className="flex flex-wrap gap-2">
                {study.channels.map((ch) => (
                  <span
                    key={ch}
                    className="border border-[#0E0E10]/18 bg-white px-3 py-1.5 font-mono text-[11px] text-[#0E0E10]"
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#0E0E10]/12">
              <button
                type="button"
                onClick={() => onStartSimilar(study.channels)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0E0E10] text-[#F4F1EA] hover:bg-[#F2B705] hover:text-[#0E0E10] font-mono text-xs font-semibold uppercase tracking-[0.14em] px-6 py-4 transition-colors"
              >
                <span>Start a similar brief</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
