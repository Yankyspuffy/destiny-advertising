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
      <header className="fixed top-0 inset-x-0 z-40 h-20 bg-[#0B1F3A]/85 backdrop-blur-md border-b border-white/10 text-white">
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
            <DestinyLogo />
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
                className="text-xs font-medium uppercase tracking-[0.12em] text-white/80 hover:text-[#F2B705] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden sm:inline-block">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-1.5 bg-[#F2B705] text-[#0B1F3A] hover:bg-white font-semibold text-xs tracking-[0.08em] uppercase px-5 py-3 transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:border-[#F2B705] hover:text-[#F2B705] transition-colors"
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
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0B1F3A] text-white px-6 pt-28 pb-12 md:hidden"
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
                  className="text-2xl font-bold uppercase tracking-[0.06em] text-white hover:text-[#F2B705] transition-colors"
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
                className="inline-flex items-center justify-center gap-2 bg-[#F2B705] text-[#0B1F3A] hover:bg-white font-semibold text-xs tracking-[0.08em] uppercase px-5 py-3.5 transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-white/60">
                Zarafa Towers, 3rd Floor, Kilimani, Nairobi
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
