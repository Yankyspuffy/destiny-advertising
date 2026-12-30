'use client';

import React from 'react';

interface DestinyLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function DestinyLogo({
  variant = 'light',
  className = '',
}: DestinyLogoProps) {
  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="2" fill={isDark ? '#1A1A1E' : '#0E0E10'} />
        <path d="M7 6H11.5V26H7V6Z" fill="#F2B705" />
        <path
          d="M13.5 6H17.2C22.4 6 25.5 9.9 25.5 16C25.5 22.1 22.4 26 17.2 26H13.5V21.8H16.8C20 21.8 21.5 19.6 21.5 16C21.5 12.4 20 10.2 16.8 10.2H13.5V6Z"
          fill="#F4F1EA"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-sm font-bold tracking-[0.14em] uppercase ${
            isDark ? 'text-[#F4F1EA]' : 'text-[#0E0E10]'
          }`}
        >
          DESTINY
        </span>
        <span className="mt-0.5 font-mono text-[9px] font-medium tracking-[0.24em] uppercase text-[#0E0E10]/60">
          {isDark ? (
            <span className="text-[#F2B705]">ADVERTISING</span>
          ) : (
            <span>ADVERTISING</span>
          )}
        </span>
      </div>
    </div>
  );
}
