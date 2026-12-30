'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  STORY_BROADCAST_NODES,
  STORY_CHAPTERS,
  type StoryChapter,
} from '@/data/content';

interface StorySequenceProps {
  onOpenBrief: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function BriefVisual() {
  const blocks = [
    { label: 'Numbers', sub: 'Target KPIs', fromX: -46, fromY: -34, rot: -6 },
    { label: 'Audience', sub: 'Who listens', fromX: 48, fromY: -28, rot: 5 },
    { label: 'Budget', sub: 'Smart spend', fromX: -42, fromY: 36, rot: 4 },
    { label: 'Market', sub: 'Kenya truth', fromX: 46, fromY: 34, rot: -5 },
  ];

  return (
    <div className="relative h-full w-full flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-white/55">
        <span>Stage 01 — Alignment</span>
        <span className="text-[#BDBF32] font-semibold">Brief</span>
      </div>

      <div className="relative grid grid-cols-2 gap-3 md:gap-4 my-auto">
        {blocks.map((b, idx) => (
          <motion.div
            key={b.label}
            initial={{ opacity: 0, x: b.fromX, y: b.fromY, rotate: b.rot }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08 + idx * 0.08,
              ease: EASE,
            }}
            className="border border-white/20 bg-white/[0.04] p-5 md:p-6"
          >
            <p className="font-display text-2xl md:text-3xl font-bold tracking-[-0.03em] text-white">
              {b.label}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.1em] text-white/55">
              {b.sub}
            </p>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.48, ease: EASE }}
          className="col-span-2 bg-[#BDBF32] text-[#0C2142] px-5 py-3.5 flex items-center justify-between"
        >
          <span className="font-display font-bold text-sm md:text-base uppercase tracking-[0.06em]">
            Insight &amp; Creativity
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.1em]">
            Locked
          </span>
        </motion.div>
      </div>

      <p className="text-xs text-white/50">
        Commercial objectives aligned before media planning begins.
      </p>
    </div>
  );
}

function DesignVisual() {
  const layers = [
    { word: 'BRIEF', delay: 0.05, tone: 'text-white/30' },
    { word: 'STORY', delay: 0.16, tone: 'text-white/65' },
    { word: 'CAMPAIGN', delay: 0.28, tone: 'text-white' },
  ];

  return (
    <div className="relative h-full w-full flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-white/55">
        <span>Stage 02 — Creative Craft</span>
        <span className="text-[#BDBF32] font-semibold">Design</span>
      </div>

      <div className="relative my-auto py-8 px-6 md:px-10">
        {/* Corner Registration Crop Marks */}
        <motion.span
          initial={{ opacity: 0, x: -12, y: -12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-[#BDBF32]"
        />
        <motion.span
          initial={{ opacity: 0, x: 12, y: -12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
          className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-[#BDBF32]"
        />
        <motion.span
          initial={{ opacity: 0, x: -12, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
          className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-[#BDBF32]"
        />
        <motion.span
          initial={{ opacity: 0, x: 12, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
          className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-[#BDBF32]"
        />

        <div className="flex flex-col gap-1">
          {layers.map((layer) => (
            <div key={layer.word} className="overflow-hidden">
              <motion.p
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.62,
                  delay: layer.delay,
                  ease: EASE,
                }}
                className={`font-display font-extrabold tracking-[-0.045em] leading-[0.96] text-[clamp(2.4rem,4.6vw,4.35rem)] ${layer.tone}`}
              >
                {layer.word}
              </motion.p>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
          style={{ transformOrigin: 'left center' }}
          className="mt-5 h-2 bg-[#BDBF32] w-full"
        />
      </div>

      <p className="text-xs text-white/50">
        Strategy turned into bold, memorable storytelling across every touchpoint.
      </p>
    </div>
  );
}

function ChannelsVisual() {
  return (
    <div className="relative h-full w-full flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-white/55">
        <span>Stage 03 — National Amplification</span>
        <span className="text-[#BDBF32] font-semibold">Channels &amp; Reach</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-auto">
        {STORY_BROADCAST_NODES.map((node, idx) => {
          const isStreet = idx >= 8;
          return (
            <motion.div
              key={node}
              initial={{ opacity: 0.12, scale: 0.94 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.45,
                delay: idx * 0.055,
                ease: EASE,
              }}
              className={`px-3.5 py-3.5 border transition-colors ${
                isStreet
                  ? 'border-[#BDBF32]/70 bg-[#BDBF32] text-[#0C2142]'
                  : 'border-white/20 bg-white/[0.06] text-white'
              }`}
            >
              <span className="block font-display text-sm md:text-[15px] font-bold tracking-[-0.015em]">
                {node}
              </span>
              <span
                className={`block text-[10px] uppercase tracking-[0.12em] mt-1 ${
                  isStreet ? 'text-[#0C2142]/70' : 'text-[#BDBF32]'
                }`}
              >
                {isStreet ? 'On Ground / Web' : 'Broadcast'}
              </span>
            </motion.div>
          );
        })}
      </div>

      <p className="text-xs text-white/50">
        Cross-channel buying across Kenyan TV, vernacular radio, outdoor &amp; digital.
      </p>
    </div>
  );
}

function ExecutionVisual({ onOpenBrief }: { onOpenBrief: () => void }) {
  const words = ['GASPS', 'SHARES', 'RESULTS'];

  return (
    <div className="relative h-full w-full flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-white/55">
        <span>Stage 04 — Delivery</span>
        <span className="text-[#BDBF32] font-semibold">Execution</span>
      </div>

      <div className="my-auto">
        {words.map((word, idx) => {
          const isFinal = idx === words.length - 1;
          return (
            <div
              key={word}
              className="overflow-hidden border-b border-white/15 py-2.5 flex items-baseline justify-between"
            >
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.62,
                  delay: 0.06 + idx * 0.12,
                  ease: EASE,
                }}
                className={`block font-display font-extrabold tracking-[-0.045em] leading-[0.95] text-[clamp(2.4rem,4.9vw,4.5rem)] ${
                  isFinal ? 'text-[#BDBF32]' : 'text-white'
                }`}
              >
                {word}
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 + idx * 0.12 }}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45"
              >
                0{idx + 1}
              </motion.span>
            </div>
          );
        })}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.52, ease: EASE }}
          className="mt-7 flex items-center justify-between gap-4"
        >
          <span className="text-xs uppercase tracking-[0.12em] text-white/60">
            Measured in real outcomes
          </span>
          <button
            type="button"
            onClick={onOpenBrief}
            className="inline-flex items-center gap-2 bg-[#BDBF32] text-[#0C2142] hover:bg-white transition-colors px-5 h-11 text-sm font-semibold"
          >
            <span>Start Your Brief</span>
            <span aria-hidden="true">→</span>
          </button>
        </motion.div>
      </div>

      <p className="text-xs text-white/50">
        Nothing leaves the studio until you are proud of what goes out.
      </p>
    </div>
  );
}

function ChapterRow({
  chapter,
  index,
  isActive,
  onSelect,
  onInView,
  onOpenBrief,
}: {
  chapter: StoryChapter;
  index: number;
  isActive: boolean;
  onSelect: () => void;
  onInView: (idx: number) => void;
  onOpenBrief: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { margin: '-40% 0px -40% 0px' });

  useEffect(() => {
    if (inView) onInView(index);
  }, [inView, index, onInView]);

  return (
    <div
      ref={rowRef}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`cursor-pointer border-l-[3px] pl-6 md:pl-8 py-8 lg:py-16 transition-all duration-300 ${
        isActive
          ? 'border-[#BDBF32] opacity-100'
          : 'border-white/15 opacity-45 hover:opacity-80'
      }`}
    >
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
        <span className={isActive ? 'text-[#BDBF32]' : 'text-white/60'}>
          {chapter.number}
        </span>
        <span className="text-white/60">{chapter.label}</span>
      </div>
      <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold tracking-[-0.03em] text-white leading-[1.1]">
        {chapter.title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.68] text-white/75 max-w-md">
        {chapter.body}
      </p>

      {/* Mobile inline graphic preview */}
      <div className="lg:hidden mt-6 border border-white/15 bg-[#08162E] p-5 min-h-[290px]">
        {chapter.id === 'brief' && <BriefVisual />}
        {chapter.id === 'design' && <DesignVisual />}
        {chapter.id === 'channels' && <ChannelsVisual />}
        {chapter.id === 'execution' && (
          <ExecutionVisual onOpenBrief={onOpenBrief} />
        )}
      </div>
    </div>
  );
}

export function StorySequence({ onOpenBrief }: StorySequenceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChapter = STORY_CHAPTERS[activeIndex];

  return (
    <section
      id="story"
      className="bg-gradient-to-b from-[#0C2142] to-[#0A0D12] text-white border-t border-white/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#BDBF32]">
              How a Brief Moves Across Kenya
            </p>
            <h2 className="mt-3 font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.2rem,5vw,4.25rem)] text-white">
              From a sharp conversation to national recall.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-white/70 max-w-md">
              We collaborate with our partners to design world-class advertising
              campaigns, and source for the right channels that give you an
              advertising push.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left narrative chapters */}
          <div className="lg:col-span-5 flex flex-col">
            {STORY_CHAPTERS.map((chapter, idx) => (
              <ChapterRow
                key={chapter.id}
                chapter={chapter}
                index={idx}
                isActive={idx === activeIndex}
                onSelect={() => setActiveIndex(idx)}
                onInView={setActiveIndex}
                onOpenBrief={onOpenBrief}
              />
            ))}
          </div>

          {/* Right sticky Swiss graphic stage (desktop) */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative h-[500px] border border-white/15 bg-[#08162E] p-10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="h-full w-full"
                >
                  {activeChapter.id === 'brief' && <BriefVisual />}
                  {activeChapter.id === 'design' && <DesignVisual />}
                  {activeChapter.id === 'channels' && <ChannelsVisual />}
                  {activeChapter.id === 'execution' && (
                    <ExecutionVisual onOpenBrief={onOpenBrief} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Chapter rail */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {STORY_CHAPTERS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left pt-2.5 border-t-2 transition-colors ${
                    idx === activeIndex
                      ? 'border-[#BDBF32] text-white'
                      : 'border-white/15 text-white/45 hover:text-white/80'
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                    {c.number} {c.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
