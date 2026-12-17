'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MapPin, X } from 'lucide-react';
import { CaseStudy } from '@/data/content';
import { useSmoothScroll } from './SmoothScrollProvider';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onBuildSimilar: (channels: string[]) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onBuildSimilar,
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
            onClick={onClose}
            className="fixed inset-0 bg-[#0A1628]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="relative z-10 h-full w-full max-w-2xl overflow-y-auto bg-[#0A1628] text-white border-l border-white/12 p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-6">
              <div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4A73C]">
                  {study.ribbon}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white"
                >
                  {study.client}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#9BA8BC]">
                  <span>{study.sector}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-white">
                    <MapPin className="h-3.5 w-3.5 text-[#D4A73C]" />
                    {study.region}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-white/15 bg-[#10203A] text-white hover:border-[#D4A73C] hover:text-[#D4A73C] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A73C]">
              {study.categories.join(' · ')}
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#E2E8F0]">
              {study.summary}
            </p>

            {/* Outcomes Strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/12 border border-white/12">
              {study.outcomes.map((outcome) => (
                <div key={outcome.metric} className="bg-[#10203A] p-4">
                  <p className="font-bold text-xl text-[#D4A73C]">
                    {outcome.metric}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9BA8BC]">
                    {outcome.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Challenge & Strategic Move */}
            <div className="mt-8 space-y-6">
              <div className="border-l-2 border-[#D4A73C] pl-5 py-1">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4A73C]">
                  CHALLENGE
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {study.challenge}
                </p>
              </div>

              <div className="border-l-2 border-white/25 pl-5 py-1">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4A73C]">
                  STRATEGIC MOVE
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {study.approach}
                </p>
              </div>
            </div>

            {/* Channels Deployed */}
            <div className="mt-8">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BA8BC]">
                CHANNELS DEPLOYED
              </h4>
              <ul className="mt-4 space-y-3">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#E2E8F0]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4A73C] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#9BA8BC]">
                Deploy a similar channel architecture
              </span>
              <button
                type="button"
                onClick={() => onBuildSimilar(study.briefChannels)}
                className="inline-flex items-center gap-2 rounded-none bg-[#D4A73C] hover:bg-[#E2BA57] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A1628] transition-colors"
              >
                <span>BUILD A SIMILAR CAMPAIGN</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
