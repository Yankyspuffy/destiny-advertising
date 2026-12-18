'use client';

import React from 'react';
import { PRESTIGE_CLIENTS } from '@/data/content';

export function ClientMarquee() {
  return (
    <div className="mx-auto max-w-[1380px] px-6 md:px-12 py-14 md:py-16 border-b border-[#08111F]/10">
      <p className="text-xs text-[#5E6673] mb-7">
        Trusted by category leaders across East Africa
      </p>

      <div className="marquee-edge-mask overflow-hidden">
        <div className="animate-client-marquee items-center">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center gap-12 md:gap-20 pr-12 md:pr-20"
            >
              {PRESTIGE_CLIENTS.map((client) => (
                <span
                  key={`${dupIdx}-${client}`}
                  className="text-lg md:text-2xl font-medium tracking-[-0.02em] text-[#08111F]/80 whitespace-nowrap select-none"
                >
                  {client}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
