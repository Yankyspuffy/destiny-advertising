'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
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
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#08111F]/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-[#F5F4EF] text-[#08111F] p-8 sm:p-12 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-8 border-b border-[#08111F]/10">
              <div>
                <p className="text-xs text-[#C99E38] font-medium">
                  {article.category}
                </p>
                <p className="mt-1.5 text-xs text-[#5E6673]">{article.meta}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="inline-flex h-10 w-10 items-center justify-center text-[#08111F]/70 hover:text-[#08111F] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id="insight-drawer-title"
              className="mt-8 font-serif text-3xl sm:text-4xl leading-[1.12] tracking-[-0.01em] text-[#08111F]"
            >
              {article.title}
            </h3>

            <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#5E6673]">
              {article.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-[#08111F]/10">
              <button
                type="button"
                onClick={onStartBrief}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#08111F] border-b border-[#08111F]/35 pb-1 hover:border-[#08111F] transition-colors"
              >
                <span>Start a campaign brief</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
