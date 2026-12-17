'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, Check, Share2, Sparkles, X } from 'lucide-react';
import { InsightArticle } from '@/data/content';

interface InsightDrawerProps {
  article: InsightArticle | null;
  onClose: () => void;
  onOpenBrief: () => void;
}

export function InsightDrawer({
  article,
  onClose,
  onOpenBrief,
}: InsightDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  const handleCopy = async () => {
    if (!article || typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/#insights-${article.id}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
    }
  };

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
            onClick={onClose}
            className="fixed inset-0 bg-[#07101E]/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 h-full w-full max-w-2xl overflow-y-auto bg-[#F7F6F2] text-[#0A1628] border-l border-[#0A1628]/10 p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#0A1628]/10 pb-5">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7218]">
                <Calendar className="h-3.5 w-3.5" />
                <span>{article.date}</span>
                <span className="text-[#94A3B8]">·</span>
                <span className="text-[#475569]">{article.readTime}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1628]/15 bg-white px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A1628] hover:border-[#E5B94C]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Share</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close article reader"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A1628]/15 bg-white text-[#0A1628] hover:border-[#E5B94C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <span className="mt-6 inline-block rounded-full border border-[#9A7218]/30 bg-[#E5B94C]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7218]">
              {article.category}
            </span>

            <h3
              id="insight-drawer-title"
              className="mt-4 font-serif text-3xl sm:text-5xl leading-[1.08] text-[#0A1628]"
            >
              {article.title}
            </h3>

            <p className="mt-5 text-base sm:text-lg font-medium leading-relaxed text-[#334155]">
              {article.excerpt}
            </p>

            {/* Executive Takeaways Box */}
            <div className="mt-8 rounded-2xl border border-[#0A1628]/10 bg-[#07101E] text-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B94C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Executive Takeaways</span>
              </div>
              <ul className="mt-4 space-y-3">
                {article.takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#E2E8F0]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5B94C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editorial Body */}
            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#1E293B]">
              {article.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-10 rounded-2xl border border-[#0A1628]/10 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7218]">
                  Destiny Editorial Desk
                </p>
                <p className="mt-1 text-sm text-[#334155]">
                  Want to apply these frameworks to your 2026 campaign?
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#07101E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5D67B] hover:bg-[#0E1B30] transition-colors"
              >
                <span>Make that Move</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
