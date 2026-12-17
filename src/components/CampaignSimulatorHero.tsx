'use client';

import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Check, Pause, Play } from 'lucide-react';
import {
  ACCENT_SWATCHES,
  BriefPrefill,
  SIMULATOR_CHANNELS,
  SIMULATOR_PRESETS,
  SimulatorChannel,
} from '@/data/content';

interface CampaignSimulatorHeroProps {
  onLaunchBrief: (prefill: BriefPrefill) => void;
}

const WAVEFORM_WEIGHTS = [
  0.38, 0.72, 0.55, 0.92, 0.64, 0.44, 0.88, 0.96, 0.52, 0.76, 0.61, 0.84, 0.41,
  0.93, 0.69, 0.54, 0.86, 0.98, 0.62, 0.47, 0.79, 0.91, 0.57, 0.73, 0.45, 0.83,
  0.64, 0.42,
];

function getBrandFontSizeClass(name: string): string {
  const len = name.trim().length;
  if (len <= 10) return 'text-3xl sm:text-5xl';
  if (len <= 18) return 'text-2xl sm:text-4xl';
  return 'text-xl sm:text-3xl';
}

function formatSmpte(totalFrames: number): string {
  const fps = 24;
  const f = totalFrames % fps;
  const totalSec = Math.floor(totalFrames / fps);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = (21 + Math.floor(totalSec / 3600)) % 24;
  return [h, m, s, f].map((v) => v.toString().padStart(2, '0')).join(':');
}

export function CampaignSimulatorHero({
  onLaunchBrief,
}: CampaignSimulatorHeroProps) {
  const [nairobiTime, setNairobiTime] = useState<string>('--:--:--');
  const [activePresetId, setActivePresetId] = useState<string>(
    SIMULATOR_PRESETS[0].id
  );
  const [brandName, setBrandName] = useState<string>(
    SIMULATOR_PRESETS[0].brandName
  );
  const [headline, setHeadline] = useState<string>(
    SIMULATOR_PRESETS[0].headline
  );
  const [accentColor, setAccentColor] = useState<string>(
    SIMULATOR_PRESETS[0].accentColor
  );
  const [activeChannel, setActiveChannel] = useState<SimulatorChannel>('ooh');

  // TV SMPTE timecode & Radio equalizer play state
  const [smpteFrames, setSmpteFrames] = useState<number>(4 * 60 * 24 + 18 * 24);
  const [radioPlaying, setRadioPlaying] = useState<boolean>(true);

  // Subtle mouse-tilt parallax for OOH billboard
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 200, damping: 24 });
  const rotateY = useSpring(rawTiltY, { stiffness: 200, damping: 24 });

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Nairobi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => setNairobiTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (activeChannel !== 'tv') return;
    const id = window.setInterval(() => {
      setSmpteFrames((prev) => prev + 2);
    }, 100);
    return () => window.clearInterval(id);
  }, [activeChannel]);

  const applyPreset = (presetId: string) => {
    const preset = SIMULATOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setBrandName(preset.brandName);
    setHeadline(preset.headline);
    setAccentColor(preset.accentColor);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeChannel !== 'ooh') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 8);
    rawTiltX.set(-ny * 8);
  };

  const handleStageMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const displayBrand = brandName.trim() || 'YOUR BRAND';
  const displayHeadline = headline.trim() || 'Make your advertising move across Kenya.';
  const activeChannelMeta =
    SIMULATOR_CHANNELS.find((c) => c.id === activeChannel) ??
    SIMULATOR_CHANNELS[0];

  return (
    <section
      id="top"
      className="bg-[#F6F5F0] text-[#0A1628] pt-8 pb-14 md:pt-10 md:pb-20"
      aria-label="Destiny Advertising Hero and Interactive Nairobi Campaign Simulator"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Part A: Editorial Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#0A1628]/14 font-mono text-[11px] tracking-[0.14em] uppercase text-[#525E70]">
          <span>DESTINY ADVERTISING LIMITED — KILIMANI, NAIROBI</span>

          <div className="flex flex-wrap items-center gap-5">
            <span className="tabular-nums text-[#0A1628]" suppressHydrationWarning>
              NBO · {nairobiTime} EAT
            </span>
            <span className="inline-flex items-center gap-2 text-[#0A1628]">
              <span className="h-2 w-2 bg-emerald-600 animate-pulse" />
              <span>ACCEPTING Q1 BRIEFS</span>
            </span>
          </div>
        </div>

        {/* Headline & Sub-Copy Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 md:mb-10">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(2.75rem,6.2vw,5.5rem)] font-extrabold tracking-[-0.045em] leading-[0.93] text-[#0A1628]">
              MAKE YOUR
              <br />
              ADVERTISING MOVE<span className="text-[#D4A73C]">.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-base md:text-[17px] leading-relaxed text-[#525E70]">
              We help businesses to co-create memorable experiences that scale their
              solutions to a wider audience.
            </p>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0A1628] mt-3">
              ↓ TYPE ANY BRAND BELOW TO PREVIEW IT LIVE ACROSS KENYA
            </p>
          </div>
        </div>

        {/* Part B: The Interactive Campaign Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#0A1628]/18 bg-white">
          {/* Left Column — Control Deck */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#0A1628]/15 flex flex-col justify-between bg-white">
            <div>
              {/* Header Strip */}
              <div className="px-5 py-3.5 border-b border-[#0A1628]/12 flex items-center justify-between bg-[#F6F5F0]/60">
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0A1628]">
                  LIVE CAMPAIGN SIMULATOR
                </span>
                <span className="text-[10px] font-mono text-[#525E70]">
                  REAL-TIME PREVIEW
                </span>
              </div>

              {/* 1-Click Client Presets */}
              <div className="px-5 pt-4 pb-3 border-b border-[#0A1628]/10">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#525E70] mb-2 block">
                  LOAD PRESET
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {SIMULATOR_PRESETS.map((preset) => {
                    const isActive = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset.id)}
                        className={`rounded-none border px-2.5 py-2 text-[11px] font-mono font-semibold tracking-[0.06em] transition-colors ${
                          isActive
                            ? 'bg-[#0A1628] text-white border-[#0A1628]'
                            : 'bg-[#F6F5F0] text-[#0A1628] border-[#0A1628]/15 hover:border-[#0A1628]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Brand Inputs & Accent Swatches */}
              <div className="px-5 py-4 space-y-3.5 border-b border-[#0A1628]/10">
                <div>
                  <label
                    htmlFor="sim-brand-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#525E70] mb-1.5"
                  >
                    Brand Name
                  </label>
                  <input
                    id="sim-brand-name"
                    type="text"
                    maxLength={28}
                    value={brandName}
                    onChange={(e) => {
                      setBrandName(e.target.value);
                      setActivePresetId('');
                    }}
                    placeholder="Enter brand name"
                    className="w-full rounded-none border border-[#0A1628]/20 focus:border-[#0A1628] px-3 py-2 text-sm font-semibold text-[#0A1628] bg-[#F6F5F0]/40 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sim-headline"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#525E70] mb-1.5"
                  >
                    Campaign Headline
                  </label>
                  <input
                    id="sim-headline"
                    type="text"
                    maxLength={64}
                    value={headline}
                    onChange={(e) => {
                      setHeadline(e.target.value);
                      setActivePresetId('');
                    }}
                    placeholder="Enter campaign headline"
                    className="w-full rounded-none border border-[#0A1628]/20 focus:border-[#0A1628] px-3 py-2 text-sm font-semibold text-[#0A1628] bg-[#F6F5F0]/40 outline-none transition-colors"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#525E70]">
                    Brand Color
                  </span>
                  <div className="flex items-center gap-2.5">
                    {ACCENT_SWATCHES.map((swatch) => {
                      const active = accentColor === swatch.hex;
                      return (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => {
                            setAccentColor(swatch.hex);
                            setActivePresetId('');
                          }}
                          aria-label={`Select ${swatch.name}`}
                          title={swatch.name}
                          style={{ backgroundColor: swatch.hex }}
                          className={`w-7 h-7 rounded-none transition-all ${
                            active
                              ? 'ring-2 ring-offset-2 ring-[#0A1628]'
                              : 'opacity-80 hover:opacity-100'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4 Interactive Channel Tabs */}
              <div className="divide-y divide-[#0A1628]/10">
                {SIMULATOR_CHANNELS.map((channel) => {
                  const isActive = activeChannel === channel.id;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setActiveChannel(channel.id)}
                      className={`relative w-full px-5 py-3.5 text-left transition-colors flex items-center justify-between ${
                        isActive ? 'bg-[#F6F5F0]' : 'bg-white hover:bg-[#F6F5F0]/50'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="simChannelIndicator"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#D4A73C]"
                        />
                      )}

                      <div>
                        <p
                          className={`font-mono text-[11px] font-semibold tracking-[0.12em] ${
                            isActive ? 'text-[#0A1628]' : 'text-[#525E70]'
                          }`}
                        >
                          {channel.index} / {channel.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#525E70]">
                          {channel.subtitle}
                        </p>
                      </div>

                      <span
                        className={`font-mono text-[11px] ${
                          isActive ? 'text-[#D4A73C]' : 'text-[#0A1628]/30'
                        }`}
                      >
                        →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conversion Footer CTA */}
            <div className="p-4 bg-[#F6F5F0]/70 border-t border-[#0A1628]/12">
              <button
                type="button"
                onClick={() =>
                  onLaunchBrief({
                    brandName: displayBrand,
                    headline: displayHeadline,
                    accentColor,
                    channels: [activeChannelMeta.briefChannel],
                  })
                }
                className="w-full py-3.5 px-4 rounded-none bg-[#0A1628] hover:bg-[#D4A73C] text-white hover:text-[#0A1628] transition-colors font-mono text-xs font-semibold tracking-[0.12em] uppercase flex items-center justify-between gap-2"
              >
                <span className="truncate">
                  LAUNCH THIS FOR {displayBrand}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Column — Live Interactive Midnight Navy Stage */}
          <div
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="lg:col-span-8 bg-[#0A1628] relative overflow-hidden flex flex-col justify-between min-h-[480px] lg:min-h-[560px]"
          >
            {/* Subtle 40px Architectural Grid Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            {/* Top Stage HUD Bar */}
            <div className="relative z-10 px-5 py-3.5 border-b border-white/10 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-white/70">
              <span>{activeChannelMeta.placementLabel}</span>
              <span className="inline-flex items-center gap-2 text-white">
                <span className="h-2 w-2 bg-[#D4A73C] animate-pulse" />
                <span>LIVE MOCKUP</span>
              </span>
            </div>

            {/* Main Visual Viewport (Single Active View via AnimatePresence mode="wait") */}
            <div className="relative z-10 flex-1 flex items-center justify-center p-6 md:p-10">
              <AnimatePresence mode="wait">
                {activeChannel === 'ooh' && (
                  <motion.div
                    key="ooh"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.22 }}
                    className="w-full flex flex-col items-center"
                    style={{ perspective: 1100 }}
                  >
                    <motion.div
                      style={{ rotateX, rotateY }}
                      className="w-full max-w-[600px] flex flex-col items-center"
                    >
                      {/* Top Metallic Catwalk + 4 Spotlights */}
                      <div className="relative w-[92%] h-3 bg-[#17263F] border-x border-t border-white/15 flex justify-around items-end">
                        {[0, 1, 2, 3].map((spot) => (
                          <div key={spot} className="relative flex flex-col items-center">
                            <div className="w-4 h-1.5 bg-[#D4A73C]" />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1.5 w-24 h-24 opacity-25"
                              style={{
                                background:
                                  'radial-gradient(ellipse at top, rgba(255,244,214,0.85), transparent 72%)',
                              }}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Heavy Steel Billboard Outer Frame */}
                      <div className="w-full border-[6px] border-[#1A2942] bg-[#060D1A] shadow-[0_30px_70px_rgba(0,0,0,0.65)]">
                        <div className="aspect-[16/8.2] w-full relative overflow-hidden bg-[#071122] flex">
                          {/* Bold Left/Diagonal Structural Accent Band */}
                          <div
                            className="w-[34%] h-full relative flex flex-col justify-between p-4 sm:p-6 transition-colors duration-300"
                            style={{ backgroundColor: accentColor }}
                          >
                            <span className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] uppercase text-white/95 bg-[#0A1628]/25 px-2 py-1 self-start">
                              DESTINY OOH
                            </span>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
                              NAIROBI · KENYA
                            </div>
                          </div>

                          {/* High-Contrast Dark Display Face */}
                          <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
                            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#9BA8BC]">
                              <span>EXPRESSWAY CORRIDOR</span>
                              <span style={{ color: accentColor }}>● 24/7</span>
                            </div>

                            <div className="my-auto py-2">
                              <p
                                className={`font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-white break-words ${getBrandFontSizeClass(
                                  displayBrand
                                )}`}
                              >
                                {displayBrand}
                              </p>
                              <p className="mt-2.5 text-xs sm:text-base font-medium text-[#E2E8F0] line-clamp-2">
                                {displayHeadline}
                              </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-[0.16em] text-[#9BA8BC]">
                              <span>HIGH-RECALL PLACEMENT</span>
                              <span className="text-white">NAIROBI</span>
                            </div>

                            {/* Slow Diagonal Light Sheen Sweep */}
                            <motion.div
                              aria-hidden="true"
                              animate={{ x: ['-120%', '220%'] }}
                              transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                repeatDelay: 3.4,
                                ease: 'easeInOut',
                              }}
                              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Architectural Steel Pylon Column */}
                      <div className="w-12 h-14 bg-gradient-to-r from-[#111D32] via-[#1E3152] to-[#111D32] border-x border-white/10" />
                    </motion.div>

                    {/* Nairobi Dusk Skyline Silhouette + Animated Highway Light Streaks */}
                    <div className="relative w-full max-w-[660px] h-10 border-t border-white/15 overflow-hidden">
                      <svg
                        viewBox="0 0 660 28"
                        className="absolute bottom-2 inset-x-0 w-full h-7 text-[#10203A]"
                        fill="currentColor"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path d="M0 28V18H28V10H46V28H72V14H96V6H118V28H154V16H182V28H220V8H248V28H290V15H318V28H420V11H448V28H486V4H514V28H552V14H588V28H620V17H660V28Z" />
                      </svg>
                      <motion.div
                        aria-hidden="true"
                        animate={{ x: ['-20%', '120%'] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                        className="absolute bottom-1 left-0 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#D4A73C] to-transparent"
                      />
                      <motion.div
                        aria-hidden="true"
                        animate={{ x: ['120%', '-25%'] }}
                        transition={{ duration: 4.1, repeat: Infinity, ease: 'linear' }}
                        className="absolute bottom-2.5 left-0 h-[2px] w-28 bg-gradient-to-r from-transparent via-red-500/80 to-transparent"
                      />
                    </div>
                  </motion.div>
                )}

                {activeChannel === 'tv' && (
                  <motion.div
                    key="tv"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.22 }}
                    className="w-full max-w-[620px]"
                  >
                    <div className="aspect-video w-full bg-[#060D1A] border border-white/15 relative overflow-hidden shadow-2xl flex flex-col justify-between">
                      {/* Atmospheric Spotlight Backdrop */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-30 transition-colors duration-300"
                        style={{
                          background: `radial-gradient(circle at 68% 34%, ${accentColor}, transparent 62%)`,
                        }}
                      />
                      {/* Abstract Horizon Studio Grid Lines */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/10"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.04]"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)',
                        }}
                      />

                      {/* Broadcast Safe-Area Crosshairs */}
                      <div aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-white/30" />
                      <div aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-white/30" />
                      <div aria-hidden="true" className="pointer-events-none absolute bottom-12 left-3 w-3 h-3 border-b border-l border-white/30" />
                      <div aria-hidden="true" className="pointer-events-none absolute bottom-12 right-3 w-3 h-3 border-b border-r border-white/30" />

                      {/* Top Broadcast Telemetry */}
                      <div className="relative z-10 px-5 pt-4 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.14em]">
                        <span className="inline-flex items-center gap-2 bg-[#0A1628]/80 border border-white/15 px-2.5 py-1 text-white">
                          <span className="h-2 w-2 bg-red-500 animate-pulse" />
                          <span>ON AIR · CH 01 NATIONAL PRIME TIME</span>
                        </span>
                        <span className="tabular-nums text-[#D4A73C] bg-[#0A1628]/80 px-2.5 py-1 border border-white/10">
                          {formatSmpte(smpteFrames)}
                        </span>
                      </div>

                      {/* Center Subtle Watermark Brand Presence */}
                      <div className="relative z-10 px-6 flex items-center justify-center opacity-20">
                        <span className="font-extrabold uppercase tracking-[0.22em] text-2xl sm:text-4xl text-white">
                          {displayBrand}
                        </span>
                      </div>

                      {/* Animated TV Lower-Third Graphic + Ticker */}
                      <div className="relative z-10">
                        <div className="mx-4 sm:mx-6 mb-3 flex items-stretch bg-white text-[#0A1628] shadow-xl">
                          <div
                            className="w-1.5 shrink-0 transition-colors duration-300"
                            style={{ backgroundColor: accentColor }}
                          />
                          <div className="flex-1 px-4 py-2.5">
                            <span
                              className="inline-block font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-white px-2 py-0.5 mb-1 transition-colors duration-300"
                              style={{ backgroundColor: accentColor }}
                            >
                              FEATURED NATIONAL CAMPAIGN
                            </span>
                            <p className="font-extrabold uppercase tracking-[-0.02em] text-lg sm:text-2xl leading-tight text-[#0A1628]">
                              {displayBrand}
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[#525E70] truncate">
                              {displayHeadline}
                            </p>
                          </div>
                        </div>

                        {/* Bottom Broadcast Ticker */}
                        <div className="bg-[#0A1628] border-t border-white/15 py-1.5 overflow-hidden font-mono text-[10px] tracking-[0.16em] text-white/80 uppercase">
                          <div className="animate-broadcast-ticker whitespace-nowrap">
                            <span className="px-4">
                              DESTINY ADVERTISING MEDIA BUYING · PRIME TIME PLACEMENT · NATIONWIDE COVERAGE ·
                            </span>
                            <span className="px-4">
                              DESTINY ADVERTISING MEDIA BUYING · PRIME TIME PLACEMENT · NATIONWIDE COVERAGE ·
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeChannel === 'radio' && (
                  <motion.div
                    key="radio"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.22 }}
                    className="w-full max-w-[620px] border border-white/15 bg-[#071121] p-5 sm:p-6 shadow-2xl"
                  >
                    {/* Console Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-2 bg-white/5 border border-white/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white">
                          <span className="h-2 w-2 bg-red-500 animate-pulse" />
                          <span>LIVE ON AIR</span>
                        </span>
                        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#9BA8BC]">
                          FM 98.4 — 105.5 · NATIONAL SYNDICATION
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setRadioPlaying((prev) => !prev)}
                        className="inline-flex items-center gap-2 rounded-none border border-white/20 bg-white/5 hover:border-[#D4A73C] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors"
                      >
                        {radioPlaying ? (
                          <>
                            <Pause className="h-3 w-3 text-[#D4A73C]" />
                            <span>PAUSE</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 text-[#D4A73C]" />
                            <span>PLAY</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* 28-Bar Live Equalizer Waveform */}
                    <div
                      className="mt-5 h-24 flex items-end gap-[3px] px-1 border-b border-white/10 pb-2"
                      aria-hidden="true"
                    >
                      {WAVEFORM_WEIGHTS.map((weight, idx) => (
                        <motion.div
                          key={idx}
                          animate={
                            radioPlaying
                              ? {
                                  height: [
                                    `${Math.round(weight * 32)}%`,
                                    `${Math.round(weight * 95)}%`,
                                    `${Math.round(weight * 48)}%`,
                                  ],
                                }
                              : { height: '14%' }
                          }
                          transition={
                            radioPlaying
                              ? {
                                  duration: 0.75 + (idx % 5) * 0.14,
                                  repeat: Infinity,
                                  repeatType: 'reverse',
                                  ease: 'easeInOut',
                                  delay: idx * 0.04,
                                }
                              : { duration: 0.25 }
                          }
                          className="flex-1"
                          style={{
                            background: `linear-gradient(to top, ${accentColor}, #D4A73C)`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Dynamic 30-Second Presenter Teleprompter Card */}
                    <div
                      className="mt-5 p-4 border-l-2 bg-white/[0.04]"
                      style={{ borderLeftColor: accentColor }}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A73C]">
                        LIVE STUDIO SCRIPT · 30s DRIVE-TIME SPOT
                      </p>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white">
                        &ldquo;Across Kenya this morning —{' '}
                        <strong className="font-bold text-[#D4A73C]">
                          {displayBrand}
                        </strong>{' '}
                        brings you a smarter way forward.{' '}
                        <strong className="font-semibold text-white">
                          {displayHeadline}
                        </strong>
                        . Catch{' '}
                        <strong className="font-bold text-[#D4A73C]">
                          {displayBrand}
                        </strong>{' '}
                        nationwide today.&rdquo;
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeChannel === 'digital' && (
                  <motion.div
                    key="digital"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.22 }}
                    className="w-full max-w-[640px] grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                    {/* Left: Mobile Ad Unit Mockup */}
                    <div className="sm:col-span-6 border-2 border-white/20 bg-[#070F1E] p-3.5 shadow-2xl">
                      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10 font-mono text-[10px] text-[#9BA8BC]">
                        <span>Kenya Digital Network · Sponsored</span>
                        <span className="border border-white/20 px-1.5 py-0.5 text-[9px] text-white">
                          Ad
                        </span>
                      </div>

                      <div className="border border-white/12 bg-[#0A1628] overflow-hidden">
                        <div
                          className="h-2 w-full transition-colors duration-300"
                          style={{ backgroundColor: accentColor }}
                        />
                        <div className="p-4">
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#D4A73C]">
                            FEATURED PARTNER
                          </span>
                          <p className="mt-1.5 font-extrabold uppercase text-xl tracking-[-0.02em] text-white">
                            {displayBrand}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#9BA8BC]">
                            {displayHeadline}
                          </p>

                          <div
                            className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300"
                            style={{ backgroundColor: accentColor }}
                          >
                            <span>Explore Now →</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-emerald-400">
                        <Check className="h-3 w-3 shrink-0" />
                        <span>50% / 1s MRC VIEWABLE IMPRESSION</span>
                      </div>
                    </div>

                    {/* Right: 3 Crisp Agency Verification KPI Tiles */}
                    <div className="sm:col-span-6 space-y-3">
                      {[
                        {
                          metric: '94.2%',
                          title: 'MRC VIEWABILITY RATE',
                          desc: 'Continuous active viewport verification',
                        },
                        {
                          metric: '100%',
                          title: 'BOT-FILTERED TRAFFIC',
                          desc: 'Human engagement & clean attribution',
                        },
                        {
                          metric: '3.9×',
                          title: 'MEASURED CAMPAIGN LIFT',
                          desc: 'Post-campaign ROI reporting',
                        },
                      ].map((kpi) => (
                        <div
                          key={kpi.title}
                          className="border border-white/12 bg-[#10203A]/80 p-4"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-extrabold text-2xl tracking-[-0.03em] text-[#D4A73C]">
                              {kpi.metric}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                              {kpi.title}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#9BA8BC]">
                            {kpi.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Stage Telemetry Bar */}
            <div className="relative z-10 px-5 py-3.5 border-t border-white/10 bg-[#071121]/80 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#9BA8BC] uppercase flex flex-wrap items-center justify-between gap-3">
              {activeChannel === 'ooh' && (
                <>
                  <span>MOMBASA RD CORRIDOR</span>
                  <span className="text-white">420K+ DAILY VIEWS</span>
                  <span>24/7 ILLUMINATED RECALL</span>
                </>
              )}
              {activeChannel === 'tv' && (
                <>
                  <span>PRIME TIME NATIONAL</span>
                  <span className="text-white">3.8M+ HOUSEHOLD REACH</span>
                  <span>NEGOTIATED AIRTIME</span>
                </>
              )}
              {activeChannel === 'radio' && (
                <>
                  <span>47 COUNTIES REACH</span>
                  <span className="text-white">DRIVE-TIME DAYPARTING</span>
                  <span>TRANSPARENT BILLING</span>
                </>
              )}
              {activeChannel === 'digital' && (
                <>
                  <span>SEM · SOCIAL · DISPLAY</span>
                  <span className="text-white">BOT-FILTERED ANALYTICS</span>
                  <span>POST-CAMPAIGN ROI</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
