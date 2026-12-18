'use client';

import React from 'react';

interface DestinyLogoProps {
  isDark?: boolean;
  className?: string;
}

export function DestinyLogo({ isDark = false, className = '' }: DestinyLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Clean architectural D mark in brushed gold & navy */}
        <path
          d="M4 3H8.2V25H4V3Z"
          fill="#C99E38"
        />
        <path
          d="M10.5 3H14.5C20.6 3 24.5 7.5 24.5 14C24.5 20.5 20.6 25 14.5 25H10.5V21H14.2C18.2 21 20.4 18.2 20.4 14C20.4 9.8 18.2 7 14.2 7H10.5V3Z"
          fill={isDark ? '#F5F4EF' : '#08111F'}
          className="transition-colors duration-500"
        />
      </svg>

      <span
        className={`text-[15px] font-medium tracking-tight transition-colors duration-500 ${
          isDark ? 'text-[#F5F4EF]' : 'text-[#08111F]'
        }`}
      >
        Destiny Advertising
      </span>
    </div>
  );
}
