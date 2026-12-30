'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DestinyLogo } from './DestinyLogo';

interface NavbarProps {
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'How We Move', href: '#story' },
  { label: 'Services', href: '#services' },
  { label: 'Partners', href: '#partners' },
  { label: 'Insights', href: '#insights' },
];

export function Navbar({ onOpenBrief }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-20 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#0C2142]/12'
          : 'bg-white border-b border-[#0C2142]/10'
      }`}
    >
      <div className="max-w-[1400px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-6">
        <a
          href="#top"
          aria-label="Destiny Advertising Home"
          className="focus:outline-none"
        >
          <DestinyLogo variant="dark" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#0C2142]/75 hover:text-[#0C2142] transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#BDBF32] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenBrief}
            className="hidden sm:inline-flex items-center gap-2 bg-[#0C2142] text-white hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors duration-200 px-5 h-11 text-[13px] font-semibold tracking-[-0.01em]"
          >
            <span>Make that Move</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#0C2142] border border-[#0C2142]/15"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute inset-x-0 top-20 bg-white border-b border-[#0C2142]/15 px-6 py-6 shadow-lg"
          >
            <nav className="flex flex-col divide-y divide-[#0C2142]/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 font-display text-xl font-semibold text-[#0C2142] hover:text-[#14376D]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBrief();
              }}
              className="mt-6 w-full h-12 bg-[#0C2142] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors"
            >
              <span>Make that Move</span>
              <span aria-hidden="true">→</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
