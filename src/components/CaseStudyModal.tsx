'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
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
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#08111F]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-[#F5F4EF] text-[#08111F] p-8 sm:p-12 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-8 border-b border-[#08111F]/10">
              <div>
                <p className="text-xs text-[#5E6673]">{study.region}</p>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#08111F]"
                >
                  {study.client}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 items-center justify-center text-[#08111F]/70 hover:text-[#08111F] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden bg-[#08111F]">
              <Image
                src={study.imageUrl}
                alt={study.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 576px"
                className="object-cover object-center"
              />
            </div>

            <p className="mt-8 text-xs font-mono uppercase tracking-[0.12em] text-[#C99E38]">
              {study.disciplines}
            </p>

            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#08111F]">
              {study.summary}
            </p>

            <div className="mt-10 pt-8 border-t border-[#08111F]/10">
              <p className="text-xs text-[#5E6673] mb-3">Channels deployed</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#08111F]">
                {study.channels.map((channel) => (
                  <span key={channel}>{channel}</span>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-[#08111F]/10">
              <button
                type="button"
                onClick={() => onStartSimilar(study.channels)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#08111F] border-b border-[#08111F]/35 pb-1 hover:border-[#08111F] transition-colors"
              >
                <span>Start a similar brief</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
