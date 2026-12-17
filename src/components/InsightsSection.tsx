'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { INSIGHTS, InsightArticle } from '@/data/content';
import { InsightDrawer } from './InsightDrawer';
import { TextReveal } from './Reveal';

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
      className="relative bg-[#F7F6F2] text-[#0A1628] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#0A1628]/15 pb-12">
          <div className="max-w-3xl">
            <TextReveal>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9A7218]">
                04 — INSIGHTS &amp; EDITORIAL DESK
              </span>
            </TextReveal>
            <TextReveal delay={0.08}>
              <h2 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-[-0.03em] text-[#0A1628]">
                Sharp perspectives on media &amp; growth
                <span className="text-[#9A7218]">.</span>
              </h2>
            </TextReveal>
          </div>

          <TextReveal delay={0.14}>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#475569]">
              Field-tested thinking from our strategy, media buying, and creative
              teams in Nairobi.
            </p>
          </TextReveal>
        </div>

        {/* 3 Architectural Article Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {INSIGHTS.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedArticle(article);
                }
              }}
              className="group cursor-pointer rounded-none border border-[#0A1628]/15 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A1628] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#64748B]">
                  <span className="text-[#9A7218]">{article.date}</span>
                  <span>{article.readTime}</span>
                </div>

                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#475569]">
                  {article.category}
                </p>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl leading-snug tracking-[-0.015em] text-[#0A1628] group-hover:text-[#9A7218] transition-colors">
                  {article.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#0A1628]/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A1628] group-hover:text-[#9A7218] transition-colors">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Article</span>
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[#0A1628]/15 bg-[#F7F6F2] text-[#0A1628] transition-all group-hover:border-[#0A1628] group-hover:bg-[#0A1628] group-hover:text-[#F5D67B]">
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
