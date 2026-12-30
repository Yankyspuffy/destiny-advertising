'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DestinyLogo } from './DestinyLogo';
import { Magnetic } from './Magnetic';

interface FooterProps {
  onOpenBrief: () => void;
}

export function Footer({ onOpenBrief }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0E0E10] text-[#F4F1EA] pt-20 pb-12 border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-white/12">
          <div className="max-w-3xl">
            <DestinyLogo variant="dark" />
            <h2 className="mt-8 font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[#F4F1EA]">
              Ready to make your{' '}
              <span className="font-serif italic font-normal text-[#F2B705]">
                move
              </span>
              ?
            </h2>
          </div>

          <Magnetic maxOffset={6}>
            <button
              type="button"
              onClick={onOpenBrief}
              className="inline-flex shrink-0 items-center gap-2 bg-[#F2B705] text-[#0E0E10] hover:bg-white font-mono text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </Magnetic>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12 pb-14 text-sm text-white/70">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2B705] mb-3">
              Office
            </p>
            <p className="text-[#F4F1EA]">
              Zarafa Towers, 3rd Floor, Kilimani, Nairobi
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2B705] mb-3">
              Contact
            </p>
            <div className="flex flex-col gap-1.5">
              <a
                href="tel:+254700029360"
                className="text-[#F4F1EA] hover:text-[#F2B705] transition-colors"
              >
                +254 700 029 360
              </a>
              <a
                href="mailto:info@destinyadvertising.org"
                className="text-[#F4F1EA] hover:text-[#F2B705] transition-colors"
              >
                info@destinyadvertising.org
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/65 hover:text-[#F2B705] transition-colors pt-1"
              >
                X (Twitter)
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2B705] mb-3">
              Newsletter
            </p>
            <p className="mb-3 text-white/70">
              Be the first to know what we are cooking for you!
            </p>

            {subscribed ? (
              <p className="font-mono text-xs text-[#F2B705]">
                Subscribed. Watch your inbox.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Work email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 border-b border-white/25 bg-transparent py-2 text-sm text-[#F4F1EA] placeholder:text-white/40 focus:border-[#F2B705] focus:outline-none"
                />
                <button
                  type="submit"
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2B705] hover:text-white transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
          <p>© 2026 Destiny Advertising Limited.</p>
          <p>Kilimani, Nairobi · Kenya</p>
        </div>
      </div>
    </footer>
  );
}
