'use client';

import React from 'react';

export function CultureSection() {
  return (
    <section
      id="culture"
      className="bg-[#0E0E10] text-[#F4F1EA] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2B705]">
          CULTURE &amp; MANIFESTO
        </p>

        <blockquote className="mt-6 font-serif italic text-3xl sm:text-5xl lg:text-6xl leading-[1.12] tracking-[-0.015em] text-[#F4F1EA] max-w-5xl">
          &ldquo;We work to inspire them and produce work that is bold,
          memorable and relevant. Work that elevates the brand experience and
          gets our clients talked about.&rdquo;
        </blockquote>

        <div className="mt-12 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
          <div>
            <p className="text-[#F2B705] uppercase tracking-[0.16em]">Studio</p>
            <p className="mt-1.5 font-sans text-sm text-white/80">
              Zarafa Towers, 3rd Floor, Kilimani, Nairobi
            </p>
          </div>
          <div>
            <p className="text-[#F2B705] uppercase tracking-[0.16em]">
              Footprint
            </p>
            <p className="mt-1.5 font-sans text-sm text-white/80">
              National TV, Radio, OOH &amp; Field Activations across Kenya
            </p>
          </div>
          <div>
            <p className="text-[#F2B705] uppercase tracking-[0.16em]">
              Accountability
            </p>
            <p className="mt-1.5 font-sans text-sm text-white/80">
              Transparent billing, live tracking &amp; post-campaign ROI audits
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
