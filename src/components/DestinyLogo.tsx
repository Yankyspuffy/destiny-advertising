'use client';

import React from 'react';

interface DestinyLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function DestinyLogo({ variant = 'light', className = '' }: DestinyLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.5"
          y="0.5"
          width="35"
          height="35"
          rx="2"
          fill={isDarkSurface ? '#10203A' : '#0A1628'}
          stroke="#D4A73C"
          strokeOpacity="0.6"
        />
        {/* Vertical Pillar of the D */}
        <path d="M10 9H13.8V27H10V9Z" fill="#D4A73C" />
        {/* Sculpted D Arc */}
        <path
          d="M15.6 9H18.8C24.2 9 27.6 12.6 27.6 18C27.6 23.4 24.2 27 18.8 27H15.6V23.4H18.5C21.8 23.4 23.8 21.3 23.8 18C23.8 14.7 21.8 12.6 18.5 12.6H15.6V9Z"
          fill="#D4A73C"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`text-sm font-extrabold tracking-[0.22em] uppercase ${
            isDarkSurface ? 'text-white' : 'text-[#0A1628]'
          }`}
        >
          DESTINY
        </span>
        <span className="mt-1 font-mono text-[9px] font-medium tracking-[0.28em] uppercase text-[#D4A73C]">
          ADVERTISING
        </span>
      </div>
    </div>
  );
}
