'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DestinyLogo } from './DestinyLogo';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { label: 'Case Studies', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Insights', href: '#insights' },
  { label: 'Culture', href: '#culture' },
];

export function Navbar({ onOpenBrief }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#F6F5F0]/92 backdrop-blur-md border-b border-[#0A1628]/14">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          aria-label="Destiny Advertising Home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
        >
          <DestinyLogo variant="light" />
        </a>

        <nav
          className="hidden md:flex items-center gap-7 lg:gap-9"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A1628]/75 hover:text-[#0A1628] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBrief}
            className="hidden sm:inline-flex items-center gap-2 rounded-none bg-[#0A1628] text-white hover:bg-[#D4A73C] hover:text-[#0A1628] transition-colors px-5 h-10 text-[11px] font-mono font-semibold tracking-[0.12em] uppercase"
          >
            <span>MAKE THAT MOVE</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-none border border-[#0A1628]/20 bg-white text-[#0A1628] hover:border-[#0A1628]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-[#0A1628]/15 bg-[#F6F5F0] px-5 py-6"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-mono text-xs uppercase tracking-[0.16em] text-[#0A1628] py-1"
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
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-none bg-[#0A1628] px-5 py-3 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-white"
              >
                <span>MAKE THAT MOVE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
