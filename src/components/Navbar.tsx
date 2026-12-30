'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DestinyLogo } from './DestinyLogo';
import { Magnetic } from './Magnetic';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Insights', href: '#insights' },
  { label: 'Culture', href: '#culture' },
];

export function Navbar({ onOpenBrief }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo, setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(mobileOpen);
    return () => setLocked(false);
  }, [mobileOpen, setLocked]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-20 bg-[#F4F1EA]/85 backdrop-blur-md border-b border-[#0E0E10]/10">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            aria-label="Destiny Advertising Home"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              scrollTo(0);
            }}
          >
            <DestinyLogo variant="light" />
          </a>

          <nav
            className="hidden md:flex items-center gap-8 lg:gap-10"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E0E10]/70 hover:text-[#0E0E10] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic maxOffset={6} className="hidden sm:inline-block">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2 bg-[#0E0E10] text-[#F4F1EA] hover:bg-[#F2B705] hover:text-[#0E0E10] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] px-5 py-3 transition-colors"
              >
                <span>Make that Move</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-[#0E0E10]/20 text-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#F4F1EA] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0E0E10] text-[#F4F1EA] px-6 pt-28 pb-12 md:hidden"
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
                  className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F1EA] hover:text-[#F2B705] transition-colors"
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
                className="inline-flex items-center justify-center gap-2 bg-[#F2B705] text-[#0E0E10] font-mono text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3.5"
              >
                <span>Make that Move</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="font-mono text-[11px] text-white/60">
                Zarafa Towers, 3rd Floor, Kilimani, Nairobi
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
