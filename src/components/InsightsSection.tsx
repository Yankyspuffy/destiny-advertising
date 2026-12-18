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
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] text-[#08111F]">
          Insights.
        </h2>

        <div className="border-t border-[#08111F]/12 mt-12">
          {INSIGHTS.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => setSelectedArticle(article)}
              className="group w-full border-b border-[#08111F]/12 py-7 md:py-9 text-left flex flex-col md:flex-row md:items-baseline justify-between gap-3 md:gap-8"
            >
              <span className="text-xl md:text-2xl font-normal tracking-[-0.02em] text-[#08111F] transition-transform duration-300 ease-out group-hover:translate-x-[6px]">
                {article.title}
              </span>

              <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                <span className="text-xs md:text-sm text-[#5E6673]">
                  {article.meta}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#08111F]/50 group-hover:text-[#08111F] transition-colors" />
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
