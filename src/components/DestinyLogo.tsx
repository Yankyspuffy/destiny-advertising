'use client';

interface DestinyLogoProps {
  variant?: 'dark' | 'light';
}

export function DestinyLogo({ variant = 'dark' }: DestinyLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/destiny-logo.webp"
        alt="Destiny Advertising"
        className="w-10 h-10 object-contain shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-bold tracking-[-0.03em] ${
            isLight ? 'text-white' : 'text-[#0C2142]'
          }`}
        >
          Destiny
        </span>
        <span
          className={`text-[10px] font-semibold tracking-[0.14em] uppercase mt-0.5 ${
            isLight ? 'text-white/70' : 'text-[#0C2142]/65'
          }`}
        >
          Advertising
        </span>
      </span>
    </span>
  );
}
