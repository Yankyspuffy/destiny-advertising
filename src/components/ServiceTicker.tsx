'use client';

import React from 'react';

const TICKER_ITEMS =
  'TV ADVERTISING ◆ RADIO SYNDICATION ◆ OUT OF HOME & BILLBOARDS ◆ ROADSHOWS & ACTIVATIONS ◆ DIGITAL MARKETING ◆ BRANDING ◆ STRATEGY & CONSULTANCY ◆ ';

export function ServiceTicker() {
  return (
    <div
      aria-label="Destiny Advertising Services Ticker"
      className="w-full bg-[#0A1628] border-y border-white/10 py-3.5 overflow-hidden"
    >
      <div className="animate-marquee whitespace-nowrap font-mono text-xs tracking-[0.2em] uppercase text-[#F6F5F0]/85 select-none">
        <span className="px-2">{TICKER_ITEMS}</span>
        <span className="px-2">{TICKER_ITEMS}</span>
      </div>
    </div>
  );
}
