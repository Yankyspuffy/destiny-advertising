'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { DestinyLogo } from './DestinyLogo';
import { Magnetic } from './Magnetic';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  isDark?: boolean;
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Insights', href: '#insights' },
];

export function Navbar({ isDark = false, onOpenBrief }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll();
  const { scrollTo, setLocked } = useSmoothScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);

    if (mobileOpen || latest < 120) {
      setHidden(false);
      return;
    }

    if (latest > prev + 4) {
      setHidden(true);
    } else if (latest < prev - 4) {
      setHidden(false);
    }
  });

  useEffect(() => {
    setLocked(mobileOpen);
    if (mobileOpen) setHidden(false);
    return () => setLocked(false);
  }, [mobileOpen, setLocked]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-40 h-20 transition-colors duration-500 ${
          scrolled
            ? isDark
              ? 'bg-[#08111F]/80 backdrop-blur-md border-b border-white/10'
              : 'bg-[#F5F4EF]/85 backdrop-blur-md border-b border-[#08111F]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1380px] items-center justify-between px-6 md:px-12">
          <a
            href="#top"
            aria-label="Destiny Advertising Home"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              scrollTo(0);
            }}
          >
            <DestinyLogo isDark={isDark} />
          </a>

          <div className="hidden md:flex items-center gap-10">
            <nav className="flex items-center gap-8" aria-label="Primary Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`text-[13px] font-normal tracking-normal opacity-65 hover:opacity-100 transition-all duration-300 ${
                    isDark ? 'text-[#F5F4EF]' : 'text-[#08111F]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <Magnetic>
              <button
                type="button"
                onClick={onOpenBrief}
                className={`group inline-flex items-center gap-1.5 text-[13px] font-medium pb-0.5 border-b transition-colors duration-300 ${
                  isDark
                    ? 'text-[#F5F4EF] border-[#F5F4EF]/30 hover:border-[#C99E38] hover:text-[#C99E38]'
                    : 'text-[#08111F] border-[#08111F]/30 hover:border-[#08111F]'
                }`}
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden text-[13px] font-medium tracking-normal transition-colors duration-300 ${
              isDark ? 'text-[#F5F4EF]' : 'text-[#08111F]'
            }`}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#08111F] text-[#F5F4EF] px-6 pt-28 pb-12 md:hidden"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-3xl font-normal tracking-[-0.03em] text-[#F5F4EF] hover:text-[#C99E38] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="border-t border-white/15 pt-8 flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBrief();
                }}
                className="inline-flex items-center justify-between text-lg font-medium text-[#C99E38]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-5 w-5" />
              </button>
              <p className="text-xs text-[#94A0B2]">
                Zarafa Towers, 3rd Floor, Kilimani, Nairobi
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
