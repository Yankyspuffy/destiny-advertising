'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { InsightArticle } from '@/data/content';
import { useSmoothScroll } from './SmoothScrollProvider';

interface InsightDrawerProps {
  article: InsightArticle | null;
  onClose: () => void;
  onStartBrief: () => void;
}

export function InsightDrawer({
  article,
  onClose,
  onStartBrief,
}: InsightDrawerProps) {
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(Boolean(article));
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setLocked(false);
    };
  }, [article, onClose, setLocked]);

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E0E10]/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-[#F4F1EA] text-[#0E0E10] p-7 sm:p-11 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#0E0E10]/12">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8860B] font-semibold">
                  {article.category}
                </p>
                <p className="mt-1 font-mono text-xs text-[#0E0E10]/60">
                  {article.meta}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#0E0E10]/20 text-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#F4F1EA] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id="insight-drawer-title"
              className="mt-7 font-serif italic text-3xl sm:text-4xl leading-[1.12] text-[#0E0E10]"
            >
              {article.title}
            </h3>

            <div className="mt-7 space-y-5 text-sm sm:text-base leading-[1.75] text-[#0E0E10]/80">
              {article.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#0E0E10]/12">
              <button
                type="button"
                onClick={onStartBrief}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0E0E10] text-[#F4F1EA] hover:bg-[#F2B705] hover:text-[#0E0E10] font-mono text-xs font-semibold uppercase tracking-[0.14em] px-6 py-4 transition-colors"
              >
                <span>Start a campaign brief</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
