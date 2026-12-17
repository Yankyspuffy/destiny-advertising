'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Share2, X } from 'lucide-react';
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
  const [copied, setCopied] = useState(false);
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(Boolean(article));
    if (!article) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setLocked(false);
    };
  }, [article, onClose, setLocked]);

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
            className="fixed inset-0 bg-[#0A1628]/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-[#F6F5F0] text-[#0A1628] border-l border-[#0A1628]/15 p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#0A1628]/14 pb-5">
              <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#525E70]">
                <span className="text-[#0A1628] font-semibold">{article.date}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-none border border-[#0A1628]/20 bg-white px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0A1628] hover:border-[#0A1628]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span>SHARE</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close article reader"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[#0A1628]/20 bg-white text-[#0A1628] hover:border-[#0A1628]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A73C]">
              {article.tag}
            </p>

            <h3
              id="insight-drawer-title"
              className="mt-3 text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-[#0A1628]"
            >
              {article.title}
            </h3>

            <p className="mt-4 text-base font-medium leading-relaxed text-[#525E70] border-l-2 border-[#D4A73C] pl-4">
              {article.excerpt}
            </p>

            <div className="mt-8 space-y-5 text-sm sm:text-base leading-relaxed text-[#0A1628]/85">
              {article.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-10 border border-[#0A1628]/15 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4A73C]">
                  DESTINY STRATEGY DESK
                </p>
                <p className="mt-1 text-sm text-[#525E70]">
                  Apply this playbook to your upcoming Kenyan campaign.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartBrief}
                className="inline-flex shrink-0 items-center gap-2 rounded-none bg-[#0A1628] hover:bg-[#D4A73C] hover:text-[#0A1628] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors"
              >
                <span>START A CAMPAIGN BRIEF</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
