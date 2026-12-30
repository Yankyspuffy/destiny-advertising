'use client';

import React from 'react';

interface DestinyLogoProps {
  className?: string;
}

export function DestinyLogo({ className = '' }: DestinyLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M3 2.5H7.8V25.5H3V2.5Z" fill="#F2B705" />
        <path
          d="M10.2 2.5H14.6C21.2 2.5 25.2 7.2 25.2 14C25.2 20.8 21.2 25.5 14.6 25.5H10.2V21H14.2C18.4 21 20.6 18.2 20.6 14C20.6 9.8 18.4 7 14.2 7H10.2V2.5Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="text-[13px] font-bold tracking-[0.2em] uppercase text-white">
          DESTINY
        </span>
        <span className="mt-1 font-mono text-[9px] font-medium tracking-[0.26em] uppercase text-[#F2B705]">
          ADVERTISING
        </span>
      </div>
    </div>
  );
}
