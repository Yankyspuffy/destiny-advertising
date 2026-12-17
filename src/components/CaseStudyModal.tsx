'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, X } from 'lucide-react';
import { BriefChannel, CaseStudy } from '@/data/content';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onOpenBrief: (channels?: BriefChannel[]) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onOpenBrief,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#07101E]/75 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 h-full w-full max-w-2xl overflow-y-auto bg-[#07101E] text-white border-l border-white/10 p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
                  {study.accentLabel}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-serif text-4xl sm:text-5xl text-white"
                >
                  {study.client}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#94A3B8]">
                  <span>{study.sector}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-[#CBD5E1]">
                    <MapPin className="h-3.5 w-3.5 text-[#E5B94C]" />
                    {study.region}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0E1B30] text-white hover:border-[#E5B94C] hover:text-[#E5B94C] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {study.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[#E5B94C]/35 bg-[#E5B94C]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5D67B]"
                >
                  {cat}
                </span>
              ))}
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#E2E8F0]">
              {study.summary}
            </p>

            {/* Outcomes Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {study.outcomes.map((outcome) => (
                <div
                  key={outcome.metric}
                  className="rounded-2xl border border-white/10 bg-[#0E1B30] p-4"
                >
                  <p className="font-serif text-2xl text-[#F5D67B]">{outcome.metric}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {outcome.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Challenge & Approach */}
            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#0E1B30]/60 p-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B94C]">
                  The Market Challenge
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {study.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0E1B30]/60 p-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B94C]">
                  Destiny Strategic Approach
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  {study.approach}
                </p>
              </div>
            </div>

            {/* Deliverables */}
            <div className="mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#94A3B8]">
                Scope &amp; Deliverables
              </h4>
              <ul className="mt-4 space-y-3">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#E2E8F0]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5B94C] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#94A3B8]">
                Ready to deploy a high-recall campaign?
              </span>
              <button
                type="button"
                onClick={() => onOpenBrief(study.briefChannels)}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B94C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#07101E] transition-all hover:bg-[#F5D67B]"
              >
                <span>Brief a Similar Campaign</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
