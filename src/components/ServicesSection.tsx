'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { CAPABILITY_COLUMNS, SERVICES, ServicePillar } from '@/data/content';

interface ServicesSectionProps {
  onOpenBrief: (channels?: string[]) => void;
}

export function ServicesSection({ onOpenBrief }: ServicesSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoveredService, setHoveredService] = useState<ServicePillar | null>(
    null
  );
  const [indexOpen, setIndexOpen] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 240, damping: 26 });
  const previewY = useSpring(rawY, { stiffness: 240, damping: 26 });

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="services"
      className="py-24 md:py-36 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Calm Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] text-[#F5F4EF]">
              Capabilities.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#94A0B2]">
              End-to-end strategy, creative production, and national media
              execution.
            </p>
          </div>
        </div>

        {/* 6 Clean Accordion Rows with Cursor-Following Hover Thumbnail */}
        <div
          ref={listRef}
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredService(null)}
          className="relative mt-16 border-t border-white/10"
        >
          {/* Floating Softly Tilted Editorial Preview (Desktop Hover Only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 z-20 overflow-visible"
          >
            <AnimatePresence>
              {hoveredService && (
                <motion.div
                  key={hoveredService.id}
                  style={{ x: previewX, y: previewY }}
                  initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  exit={{ opacity: 0, scale: 0.9, rotate: -5 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -top-[85px] left-10 h-[170px] w-[260px] overflow-hidden bg-[#0E1A2D] shadow-2xl border border-white/15"
                >
                  <Image
                    src={hoveredService.previewImage}
                    alt={hoveredService.previewAlt}
                    fill
                    sizes="260px"
                    className="object-cover brightness-[0.88] contrast-[1.06]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredService(service)}
                className="relative z-10 border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenId((prev) => (prev === service.id ? null : service.id))
                  }
                  aria-expanded={isOpen}
                  className="w-full py-7 md:py-9 text-left flex items-center justify-between gap-6 group"
                >
                  <div className="flex items-baseline gap-6 md:gap-12">
                    <span className="font-mono text-xs text-[#94A0B2]">
                      {service.number}
                    </span>
                    <span
                      className={`text-2xl md:text-4xl font-normal tracking-[-0.025em] transition-colors duration-300 ${
                        isOpen
                          ? 'text-[#C99E38]'
                          : 'text-[#F5F4EF] group-hover:text-[#C99E38]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <span className="text-[#94A0B2] group-hover:text-[#F5F4EF] transition-colors shrink-0">
                    {isOpen ? (
                      <Minus className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="service-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-9 md:pl-16 max-w-2xl">
                        <p className="text-[15px] md:text-[17px] leading-[1.65] text-[#94A0B2]">
                          {service.description}
                        </p>

                        <button
                          type="button"
                          onClick={() => onOpenBrief([service.channelName])}
                          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#F5F4EF] border-b border-white/25 pb-1 hover:border-[#C99E38] hover:text-[#C99E38] transition-colors"
                        >
                          <span>Inquire about {service.title}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Understated Extended Capabilities Index Toggle */}
        <div className="mt-14">
          <button
            type="button"
            onClick={() => setIndexOpen((prev) => !prev)}
            aria-expanded={indexOpen}
            className="inline-flex items-center gap-2.5 text-sm font-normal text-[#94A0B2] hover:text-[#F5F4EF] transition-colors"
          >
            <span>
              {indexOpen
                ? 'Hide full capabilities index −'
                : 'View full capabilities index +'}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {indexOpen && (
              <motion.div
                key="capabilities-index"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10 border-t border-white/10 mt-6">
                  {CAPABILITY_COLUMNS.map((col) => (
                    <div key={col.title}>
                      <h3 className="text-sm font-medium text-[#C99E38] mb-4">
                        {col.title}
                      </h3>
                      <ul className="space-y-2.5 text-sm text-[#94A0B2]">
                        {col.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
