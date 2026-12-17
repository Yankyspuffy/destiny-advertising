'use client';

import React from 'react';

const PROOF_ITEMS = [
  {
    label: 'NAIROBI HQ',
    value: 'Zarafa Towers, 3rd Floor, Kilimani',
  },
  {
    label: '360° MEDIA BUYING',
    value: 'TV, Radio, Billboards, Roadshows & Digital',
  },
  {
    label: 'ACCOUNTABLE ROI',
    value: 'Live Tracking & Post-Campaign Audits',
  },
];

export function CultureSection() {
  return (
    <section
      id="culture"
      className="bg-[#0A1628] text-white py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4A73C]">
          CULTURE &amp; ETHOS
        </span>

        <blockquote className="mt-5 text-2xl md:text-4xl font-semibold tracking-tight leading-[1.2] text-white max-w-4xl">
          &ldquo;We work to inspire them and produce work that is bold,
          memorable and relevant. Work that elevates the brand experience and
          gets our clients talked about.&rdquo;
        </blockquote>

        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/12 pt-8 mt-10 gap-6 font-mono">
          {PROOF_ITEMS.map((item) => (
            <div key={item.label}>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4A73C]">
                {item.label}
              </p>
              <p className="mt-2 text-sm text-[#E2E8F0] font-sans font-medium">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
