'use client';

import { useState, type FormEvent } from 'react';
import { AGENCY_COPY } from '@/data/content';
import { DestinyLogo } from './DestinyLogo';

interface FooterProps {
  onOpenBrief: () => void;
}

export function Footer({ onOpenBrief }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full">
      {/* Bold Citron Color-Block Closing CTA */}
      <div className="bg-[#BDBF32] text-[#0C2142]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display font-bold tracking-[-0.045em] leading-[0.95] text-[clamp(2.5rem,6vw,5.2rem)]">
                Ready to make your advertising move?
              </h2>
              <p className="mt-6 text-base md:text-lg leading-[1.6] text-[#0C2142]/80 max-w-2xl">
                {AGENCY_COPY.cultureQuote}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-3 bg-[#0C2142] text-white hover:bg-[#0A0D12] transition-colors px-8 h-14 text-sm font-semibold"
              >
                <span>Make that Move</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Destiny Navy Footer */}
      <div className="bg-[#0C2142] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/12">
            {/* Brand + Newsletter */}
            <div className="lg:col-span-6">
              <DestinyLogo variant="light" />
              <p className="mt-8 font-display text-2xl font-bold tracking-[-0.025em] max-w-md">
                Be the first to know what we are cooking for you!
              </p>
              <p className="mt-2.5 text-sm text-white/65 max-w-md leading-relaxed">
                Discover trends, inspirations, and special solutions as we bring
                the world of design, marketing and advertising directly to your
                inbox.
              </p>

              {subscribed ? (
                <p className="mt-6 text-sm font-semibold text-[#BDBF32]">
                  You&apos;re on the Destiny Path. Watch your inbox.
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your work email"
                    aria-label="Email address for newsletter"
                    className="flex-1 h-12 px-4 bg-white/[0.06] border border-white/25 text-white placeholder:text-white/45 text-sm outline-none focus:border-[#BDBF32]"
                  />
                  <button
                    type="submit"
                    className="h-12 px-5 bg-[#BDBF32] text-[#0C2142] hover:bg-white transition-colors text-xs font-semibold uppercase tracking-[0.1em] shrink-0"
                  >
                    Join the Destiny Path
                  </button>
                </form>
              )}
            </div>

            {/* Office & Contact */}
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BDBF32]">
                Visit Us
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                {AGENCY_COPY.contact.address}
              </p>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-[#BDBF32]">
                Direct
              </p>
              <div className="mt-4 flex flex-col gap-2 text-sm text-white/85">
                <a
                  href={AGENCY_COPY.contact.phoneHref}
                  className="hover:text-[#BDBF32] transition-colors"
                >
                  {AGENCY_COPY.contact.phoneDisplay}
                </a>
                <a
                  href={`mailto:${AGENCY_COPY.contact.email}`}
                  className="hover:text-[#BDBF32] transition-colors"
                >
                  {AGENCY_COPY.contact.email}
                </a>
              </div>
            </div>

            {/* Navigation & Connect */}
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BDBF32]">
                Navigate
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#work" className="hover:text-[#BDBF32] transition-colors">
                    Our Case Studies
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#BDBF32] transition-colors">
                    How We Move
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#BDBF32] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#partners" className="hover:text-[#BDBF32] transition-colors">
                    Partners &amp; Media
                  </a>
                </li>
                <li>
                  <a href="#insights" className="hover:text-[#BDBF32] transition-colors">
                    Insights
                  </a>
                </li>
                <li>
                  <a
                    href={AGENCY_COPY.contact.xUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#BDBF32] transition-colors"
                  >
                    X (Twitter) ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
            <p>© 2026 Destiny Advertising Limited. All Rights Reserved.</p>
            <p>Nairobi, Kenya</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
