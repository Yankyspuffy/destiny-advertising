'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BriefPrefill, INSIGHTS, InsightArticle } from '@/data/content';
import { InsightDrawer } from './InsightDrawer';

interface InsightsSectionProps {
  onOpenBrief: (prefill?: BriefPrefill) => void;
}

export function InsightsSection({ onOpenBrief }: InsightsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(
    null
  );

  return (
    <section
      id="insights"
      className="bg-[#F6F5F0] text-[#0A1628] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#525E70]">
              04 / INSIGHTS
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[0.96] text-[#0A1628]">
              Thinking from the strategy desk
              <span className="text-[#D4A73C]">.</span>
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#525E70]">
            EDITORIAL ARCHIVE · NAIROBI
          </span>
        </div>

        {/* 3 Clean Editorial List Rows */}
        <div className="border-t border-[#0A1628]/15 mt-8">
          {INSIGHTS.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => setSelectedArticle(article)}
              className="group w-full border-b border-[#0A1628]/15 py-6 md:py-7 px-1 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors hover:bg-white/70"
            >
              <span className="md:col-span-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#525E70]">
                {article.date}
              </span>

              <span className="md:col-span-7 text-lg sm:text-2xl font-bold tracking-[-0.02em] text-[#0A1628] group-hover:text-[#D4A73C] transition-colors">
                {article.title}
              </span>

              <span className="md:col-span-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#525E70]">
                {article.tag}
              </span>

              <span className="md:col-span-1 flex md:justify-end items-center gap-1 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0A1628] group-hover:text-[#D4A73C]">
                <span>READ</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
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
