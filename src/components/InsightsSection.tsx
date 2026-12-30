'use client';

import { motion } from 'framer-motion';
import { INSIGHTS, type InsightArticle } from '@/data/content';

interface InsightsSectionProps {
  onSelectArticle: (article: InsightArticle) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function InsightsSection({ onSelectArticle }: InsightsSectionProps) {
  return (
    <section id="insights" className="bg-[#F3F4F1] text-[#0A0D12]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2142]/60">
              Insights
            </p>
            <h2 className="mt-3 font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.3rem,5vw,4.25rem)] text-[#0C2142]">
              From the strategy desk.
            </h2>
          </div>
          <p className="text-sm text-[#0A0D12]/65 max-w-sm">
            Field notes on Out of Home, realistic goal-setting, and what makes
            advertising campaigns perform in Kenya.
          </p>
        </div>

        <div className="border-t border-[#0C2142]/15 divide-y divide-[#0C2142]/15 border-b">
          {INSIGHTS.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                className="group w-full text-left py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center focus:outline-none"
              >
                <div className="md:col-span-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]">
                    {article.date}
                  </p>
                  <p className="mt-1 text-xs text-[#0A0D12]/60">
                    By {article.author}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.025em] leading-[1.15] text-[#0C2142] group-hover:translate-x-1.5 transition-transform duration-200">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm md:text-[15px] text-[#0A0D12]/68 max-w-2xl">
                    {article.excerpt}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0C2142]">
                  <span>Read</span>
                  <span
                    aria-hidden="true"
                    className="text-base group-hover:translate-x-1 transition-transform duration-200"
                  >
                    →
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
