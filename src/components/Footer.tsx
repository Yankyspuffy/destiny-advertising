'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { DestinyLogo } from './DestinyLogo';
import { MagneticButton } from './MagneticButton';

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
    <footer className="bg-[#06090F] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        {/* Top CTA Banner */}
        <div className="border border-white/15 bg-[#0B101B] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
              READY WHEN YOU ARE
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl leading-[1.04] tracking-[-0.02em] text-white">
              Let&apos;s build your next category-defining campaign
              <span className="text-[#E5B94C]">.</span>
            </h2>
          </div>

          <MagneticButton>
            <button
              type="button"
              onClick={onOpenBrief}
              className="inline-flex shrink-0 items-center gap-3 rounded-none bg-[#E5B94C] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#07101E] hover:bg-[#F5D67B] transition-colors"
            >
              <span>Make that Move</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </MagneticButton>
        </div>

        {/* Main Footer Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10 pb-14">
          {/* Brand + Newsletter */}
          <div className="md:col-span-5">
            <DestinyLogo variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Be the first to know what we are cooking for you!
            </p>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 border border-[#E5B94C]/40 bg-[#E5B94C]/10 px-4 py-2.5 text-xs font-medium text-[#F5D67B]">
                <CheckCircle2 className="h-4 w-4" />
                <span>You&apos;re on the Destiny Dispatch list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex flex-col sm:flex-row gap-2 max-w-md"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="flex-1 rounded-none border border-white/15 bg-[#0E1B30] px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#E5B94C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-none bg-[#E5B94C] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#07101E] hover:bg-[#F5D67B] transition-colors"
                >
                  <span>Subscribe</span>
                </button>
              </form>
            )}
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5B94C]">
              Agency
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#94A3B8]">
              <li>
                <a href="#case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services &amp; Capabilities
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Our 3-Step Process
                </a>
              </li>
              <li>
                <a href="#insights" className="hover:text-white transition-colors">
                  Insights Desk
                </a>
              </li>
              <li>
                <a href="#culture" className="hover:text-white transition-colors">
                  Culture
                </a>
              </li>
            </ul>
          </div>

          {/* Office & Direct Contact */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5B94C]">
              Nairobi Studio
            </p>
            <ul className="mt-5 space-y-4 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#E5B94C] mt-1" />
                <span>Zarafa Towers, 3rd Floor, Kilimani, Nairobi</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#E5B94C]" />
                <a
                  href="tel:+254700029360"
                  className="hover:text-[#F5D67B] transition-colors"
                >
                  +254 700 029 360
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#E5B94C]" />
                <a
                  href="mailto:info@destinyadvertising.org"
                  className="hover:text-[#F5D67B] transition-colors"
                >
                  info@destinyadvertising.org
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Destiny Advertising on X (Twitter)"
                  className="inline-flex items-center gap-2 rounded-none border border-white/15 bg-[#0E1B30] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#CBD5E1] hover:border-[#E5B94C] hover:text-[#F5D67B] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>Follow on X</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© 2026 Destiny Advertising Limited.</p>
          <p>Nairobi, Kenya · Make Your Advertising Move</p>
        </div>
      </div>
    </footer>
  );
}
