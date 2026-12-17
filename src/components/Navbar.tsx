'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DestinyLogo } from './DestinyLogo';
import { MagneticButton } from './MagneticButton';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Insights', href: '#insights' },
  { label: 'Culture', href: '#culture' },
];

export function Navbar({ onOpenBrief }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 h-[72px] border-b border-white/10 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#06090F]/92 backdrop-blur-xl'
            : 'bg-[#06090F]/35 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-10">
          <a
            href="#top"
            aria-label="Destiny Advertising Home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo(0);
            }}
          >
            <DestinyLogo variant="dark" />
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#94A3B8] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex h-full items-center gap-3">
            <MagneticButton className="hidden sm:inline-block" strength={0.22}>
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2 rounded-none bg-[#E5B94C] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#07101E] transition-colors hover:bg-[#F5D67B]"
              >
                <span>MAKE THAT MOVE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/15 bg-[#0E1B30]/80 text-white hover:border-[#E5B94C]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[72px] z-30 border-b border-white/10 bg-[#06090F]/95 backdrop-blur-2xl px-6 py-8 md:hidden"
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-lg font-serif tracking-wide text-white hover:text-[#E5B94C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBrief();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-none bg-[#E5B94C] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#07101E]"
              >
                <span>MAKE THAT MOVE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
