'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DestinyLogo } from './DestinyLogo';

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
    <footer className="bg-[#0A1628] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-14 md:py-16">
        {/* Top Row: Bold CTA + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <DestinyLogo variant="dark" />
            <h2 className="mt-6 text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[0.98] text-white">
              Ready to make your move<span className="text-[#D4A73C]">?</span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9BA8BC] mb-3">
              Be the first to know what we are cooking for you!
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 border border-[#D4A73C]/50 bg-[#10203A] px-4 py-3 font-mono text-xs text-[#D4A73C]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>SUBSCRIBED TO DESTINY DISPATCH.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Work email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="flex-1 rounded-none border border-white/15 bg-[#10203A] px-4 py-3 text-sm text-white placeholder:text-[#9BA8BC] focus:border-[#D4A73C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-none bg-[#D4A73C] hover:bg-[#E2BA57] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A1628] transition-colors"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-8 mt-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A73C]">
              OFFICE:
            </p>
            <p className="mt-2 text-sm text-[#E2E8F0]">
              Zarafa Towers, 3rd Floor, Kilimani, Nairobi
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A73C]">
              DIRECT:
            </p>
            <div className="mt-2 flex flex-col gap-1.5 text-sm">
              <a
                href="tel:+254700029360"
                className="text-[#E2E8F0] hover:text-[#D4A73C] transition-colors"
              >
                +254 700 029 360
              </a>
              <a
                href="mailto:info@destinyadvertising.org"
                className="text-[#E2E8F0] hover:text-[#D4A73C] transition-colors"
              >
                info@destinyadvertising.org
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A73C]">
              CONNECT:
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-none border border-white/15 bg-[#10203A] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:border-[#D4A73C] hover:text-[#D4A73C] transition-colors"
              >
                <span>X (TWITTER)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2 rounded-none bg-white text-[#0A1628] hover:bg-[#D4A73C] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <span>Start a Brief</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA8BC]">
          <p>© 2026 Destiny Advertising Limited. All rights reserved.</p>
          <p>NAIROBI, KENYA</p>
        </div>
      </div>
    </footer>
  );
}
