'use client';

import React from 'react';

interface DestinyLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function DestinyLogo({ variant = 'dark', className = '' }: DestinyLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="destiny-gold-grad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D67B" />
            <stop offset="55%" stopColor="#E5B94C" />
            <stop offset="100%" stopColor="#B88622" />
          </linearGradient>
        </defs>
        {/* Architectural outer frame */}
        <rect
          x="2"
          y="2"
          width="40"
          height="40"
          rx="10"
          fill={isLight ? '#07101E' : '#0E1B30'}
          stroke="url(#destiny-gold-grad)"
          strokeWidth="1.4"
        />
        {/* Left architectural pillar of the D */}
        <path
          d="M13 11.5H17.5V32.5H13V11.5Z"
          fill="url(#destiny-gold-grad)"
        />
        {/* Sculpted D arc */}
        <path
          d="M19.5 11.5H23.2C29.4 11.5 33.5 15.6 33.5 22C33.5 28.4 29.4 32.5 23.2 32.5H19.5V28.3H22.8C26.7 28.3 29.1 25.8 29.1 22C29.1 18.2 26.7 15.7 22.8 15.7H19.5V11.5Z"
          fill="url(#destiny-gold-grad)"
        />
        {/* Crown accent dot */}
        <circle cx="15.25" cy="8.2" r="1.35" fill="#F5D67B" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`text-sm font-semibold tracking-[0.26em] uppercase ${
            isLight ? 'text-[#0A1628]' : 'text-white'
          }`}
        >
          DESTINY
        </span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.34em] uppercase text-[#E5B94C]">
          ADVERTISING
        </span>
      </div>
    </div>
  );
}
