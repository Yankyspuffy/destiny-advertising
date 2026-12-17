'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { TextReveal } from './Reveal';
import { MagneticButton } from './MagneticButton';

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
      className="relative bg-[#0B101B] text-white py-24 sm:py-36 border-t border-white/10 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <TextReveal>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#E5B94C]">
                05 — STUDIO &amp; CULTURE
              </span>
            </TextReveal>
            <TextReveal delay={0.08}>
              <h2 className="mt-4 font-serif text-4xl sm:text-6xl leading-[0.98] tracking-[-0.03em] text-white">
                Strategy-led, creatively fearless, built in Nairobi
                <span className="text-[#E5B94C]">.</span>
              </h2>
            </TextReveal>
            <p className="mt-6 text-base leading-relaxed text-[#CBD5E1]">
              At Destiny Advertising Limited, we don&apos;t separate big-picture
              media intelligence from bold creative execution. Our team blends
              analytical rigor with cultural intuition to co-create campaigns that
              stand out across Kenya and beyond.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="inline-flex items-center gap-3 rounded-none bg-[#E5B94C] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#06090F] hover:bg-[#F5D67B] transition-colors"
                >
                  <span>Sit With Our Team</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </MagneticButton>

              <span className="inline-flex items-center gap-2 text-xs text-[#CBD5E1]">
                <MapPin className="h-3.5 w-3.5 text-[#E5B94C]" />
                Zarafa Towers, 3rd Floor, Kilimani
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 divide-y divide-white/10 border border-white/10 bg-[#06090F]">
            {CULTURE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 sm:p-7 hover:bg-[#0B101B] transition-colors"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-sm font-semibold text-[#E5B94C] mt-1">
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
