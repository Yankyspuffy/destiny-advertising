'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { InsightArticle } from '@/data/content';

interface InsightDrawerProps {
  article: InsightArticle | null;
  onClose: () => void;
  onOpenBrief: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function InsightDrawer({
  article,
  onClose,
  onOpenBrief,
}: InsightDrawerProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={article.title}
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
            <div className="sticky top-0 z-10 bg-white border-b border-[#0C2142]/12 px-6 md:px-10 py-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]/60">
                Insights — {article.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="w-10 h-10 border border-[#0C2142]/15 flex items-center justify-center text-[#0C2142] hover:bg-[#0C2142] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 md:p-10 flex-1 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]/60">
                {article.date} · By {article.author}
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0C2142]">
                {article.title}
              </h2>

              <div className="mt-6 h-[3px] w-16 bg-[#BDBF32]" />

              <div className="mt-8 space-y-5 text-base md:text-[17px] leading-[1.75] text-[#0A0D12]/80">
                {article.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-auto pt-12">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBrief();
                  }}
                  className="w-full h-14 bg-[#0C2142] text-white hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors font-semibold text-sm flex items-center justify-between px-6"
                >
                  <span>Start a Campaign Brief</span>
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
