'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHTS, InsightArticle } from '@/data/content';
import { InsightDrawer } from './InsightDrawer';

interface InsightsSectionProps {
  onOpenBrief: (channels?: string[]) => void;
}

export function InsightsSection({ onOpenBrief }: InsightsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(
    null
  );

  return (
    <section
      id="insights"
      className="bg-[#F4F1EA] text-[#0E0E10] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0E0E10]/60">
              04 / INSIGHTS DESK
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[0.98] text-[#0E0E10]">
              Thinking from{' '}
              <span className="font-serif italic font-normal">Nairobi</span>
              <span className="text-[#F2B705]">.</span>
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0E0E10]/60">
            EDITORIAL ARCHIVE
          </span>
        </div>

        <div className="border-t border-[#0E0E10]/14 mt-10">
          {INSIGHTS.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => setSelectedArticle(article)}
              className="group w-full border-b border-[#0E0E10]/14 py-6 md:py-8 px-1 text-left flex flex-col md:flex-row md:items-baseline justify-between gap-3 md:gap-8 hover:bg-white/60 transition-colors"
            >
              <span className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0E0E10] transition-transform duration-300 group-hover:translate-x-1.5">
                {article.title}
              </span>

              <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                <span className="font-mono text-xs text-[#0E0E10]/60">
                  {article.meta}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#0E0E10]/50 group-hover:text-[#F2B705] transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <InsightDrawer
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onStartBrief={() => {
          setSelectedArticle(null);
          onOpenBrief();
        }}
      />
    </section>
  );
}
