'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

interface CultureSectionProps {
  onOpenBrief: () => void;
}

const CULTURE_PILLARS = [
  {
    num: '01',
    title: 'Candid Collaboration',
    copy: 'We listen in your language—translating boardroom revenue targets into creative narratives audiences feel immediately.',
  },
  {
    num: '02',
    title: 'East African Fluency',
    copy: 'Rooted in Kilimani, Nairobi, with deep media relationships and field reach spanning metropolitan hubs and rural counties.',
  },
  {
    num: '03',
    title: 'Transparent Accountability',
    copy: 'From rate-card negotiation to post-campaign spot verification and ROI analytics, every shilling is accounted for.',
  },
];

export function CultureSection({ onOpenBrief }: CultureSectionProps) {
  return (
    <section
      id="culture"
      className="relative bg-[#0E1B30] text-white py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#E5B94C]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
              <span className="h-px w-8 bg-[#E5B94C]" />
              Studio &amp; Culture
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.04] tracking-tight text-white">
              Strategy-led, creatively{' '}
              <span className="italic text-[#E5B94C]">fearless</span>, built in
              Nairobi.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#CBD5E1]">
              At Destiny Advertising Limited, we don&apos;t separate big-picture
              media intelligence from bold creative execution. Our team blends
              analytical rigor with cultural intuition to co-create campaigns that
              stand out across Kenya and beyond.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#E5B94C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#07101E] hover:bg-[#F5D67B] transition-colors"
              >
                <span>Sit With Our Team</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07101E]/70 px-4 py-2.5 text-xs text-[#CBD5E1]">
                <MapPin className="h-3.5 w-3.5 text-[#E5B94C]" />
                Zarafa Towers, 3rd Floor, Kilimani
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {CULTURE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/10 bg-[#07101E]/85 p-6 hover:border-[#E5B94C]/50 transition-colors"
              >
                <div className="flex items-start gap-5">
                  <span className="font-serif text-3xl text-[#E5B94C]">
                    {pillar.num}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {pillar.copy}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
