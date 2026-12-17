'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Calendar } from 'lucide-react';
import { INSIGHTS, InsightArticle } from '@/data/content';
import { InsightDrawer } from './InsightDrawer';

interface InsightsSectionProps {
  onOpenBrief: () => void;
}

export function InsightsSection({ onOpenBrief }: InsightsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(
    null
  );

  return (
    <section
      id="insights"
      className="relative bg-[#F7F6F2] text-[#0A1628] py-24 sm:py-32 bg-architectural-grid-light"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#0A1628]/10 pb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7218]">
              <span className="h-px w-8 bg-[#E5B94C]" />
              Insights &amp; Editorial Desk
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.04] tracking-tight text-[#0A1628]">
              Sharp perspectives on{' '}
              <span className="italic text-[#9A7218]">media &amp; growth</span>.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#475569]">
            Field-tested thinking from our strategy, media buying, and creative
            teams in Nairobi.
          </p>
        </div>

        {/* 3 Article Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {INSIGHTS.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              onClick={() => setSelectedArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedArticle(article);
                }
              }}
              className="group cursor-pointer rounded-3xl border border-[#0A1628]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E5B94C] hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5 text-[#9A7218]">
                    <Calendar className="h-3.5 w-3.5" />
                    {article.date}
                  </span>
                  <span>{article.readTime}</span>
                </div>

                <span className="mt-4 inline-block rounded-full border border-[#0A1628]/10 bg-[#F7F6F2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0A1628]">
                  {article.category}
                </span>

                <h3 className="mt-4 font-serif text-2xl sm:text-3xl leading-snug text-[#0A1628] group-hover:text-[#9A7218] transition-colors">
                  {article.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#0A1628]/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A1628] group-hover:text-[#9A7218] transition-colors">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Article</span>
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0A1628]/15 bg-[#F7F6F2] text-[#0A1628] transition-all group-hover:border-[#E5B94C] group-hover:bg-[#E5B94C]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <InsightDrawer
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenBrief={() => {
          setSelectedArticle(null);
          onOpenBrief();
        }}
      />
    </section>
  );
}
