'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  CASE_STUDIES,
  CaseStudy,
  WORK_FILTERS,
  WorkFilter,
} from '@/data/content';
import { CaseStudyModal } from './CaseStudyModal';

interface CaseStudiesProps {
  onOpenBrief: (channels?: string[]) => void;
}

const SPRING = { type: 'spring' as const, stiffness: 180, damping: 24 };

interface ParallaxCardProps {
  study: CaseStudy;
  index: number;
  onSelect: (study: CaseStudy) => void;
  onImageEnter: () => void;
  onImageLeave: () => void;
  onImageMove: (e: React.MouseEvent<HTMLDivElement>) => void;
}

function CaseCard({
  study,
  index,
  onSelect,
  onImageEnter,
  onImageLeave,
  onImageMove,
}: ParallaxCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={SPRING}
      onClick={() => onSelect(study)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(study);
        }
      }}
      className={`group cursor-pointer flex flex-col ${
        index % 2 === 1 ? 'md:mt-16' : ''
      }`}
    >
      <div
        ref={frameRef}
        onMouseEnter={onImageEnter}
        onMouseLeave={onImageLeave}
        onMouseMove={onImageMove}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E10] lg:cursor-none"
      >
        <motion.div
          style={{ y: imageY }}
          className="relative -top-[7%] h-[114%] w-full will-change-transform"
        >
          <Image
            src={study.imageUrl}
            alt={study.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </motion.div>
      </div>

      <div className="pt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0E0E10]/12 pb-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0E0E10] group-hover:text-[#B8860B] transition-colors">
          {study.client}
        </h3>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0E0E10]/60">
          {study.disciplines}
        </span>
      </div>
    </motion.article>
  );
}

export function CaseStudies({ onOpenBrief }: CaseStudiesProps) {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [hoveringImage, setHoveringImage] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const cursorX = useSpring(rawX, { stiffness: 300, damping: 28 });
  const cursorY = useSpring(rawY, { stiffness: 300, damping: 28 });

  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const filtered =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.filterTags.includes(activeFilter));

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#F4F1EA] text-[#0E0E10] py-20 md:py-28"
    >
      {/* Desktop Floating VIEW CASE ↗ Hover Circle */}
      <motion.div
        aria-hidden="true"
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: hoveringImage ? 1 : 0,
          scale: hoveringImage ? 1 : 0.72,
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none hidden lg:flex absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-[88px] w-[88px] rounded-full bg-[#F2B705] text-[#0E0E10] items-center justify-center shadow-2xl z-30"
      >
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-center leading-tight">
          VIEW CASE ↗
        </span>
      </motion.div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0E0E10]/12">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0E0E10]/60">
              01 / SELECTED WORK
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#0E0E10]">
              Six brands moving{' '}
              <span className="font-serif italic font-normal">Kenya</span>
              <span className="text-[#F2B705]">.</span>
            </h2>
          </div>

          {/* Filter Pills with Spring layoutId */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter case studies by channel"
          >
            {WORK_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] border transition-colors ${
                    isActive
                      ? 'text-[#F4F1EA] border-[#0E0E10]'
                      : 'text-[#0E0E10]/75 border-[#0E0E10]/15 hover:border-[#0E0E10]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workFilterActive"
                      transition={SPRING}
                      className="absolute inset-0 bg-[#0E0E10]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Filterable Gallery */}
        <motion.div
          layout
          className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 md:gap-y-16"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((study, idx) => (
              <CaseCard
                key={study.id}
                study={study}
                index={idx}
                onSelect={setSelectedStudy}
                onImageEnter={() => setHoveringImage(true)}
                onImageLeave={() => setHoveringImage(false)}
                onImageMove={handleImageMove}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onStartSimilar={(channels) => {
          setSelectedStudy(null);
          onOpenBrief(channels);
        }}
      />
    </section>
  );
}
