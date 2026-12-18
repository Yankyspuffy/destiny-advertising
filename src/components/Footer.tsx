'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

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
    <footer className="bg-[#08111F] text-[#F5F4EF] pt-24 pb-12">
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Massive, Unhurried Closing CTA */}
        <div className="max-w-4xl">
          <h2 className="text-[clamp(2.5rem,5.5vw,4.75rem)] font-medium tracking-[-0.04em] leading-[1.0] text-[#F5F4EF]">
            Ready to make your move?
          </h2>

          <button
            type="button"
            onClick={onOpenBrief}
            className="mt-8 inline-flex items-center gap-2 text-base font-medium text-[#C99E38] border-b border-[#C99E38]/40 pb-1 hover:border-[#C99E38] transition-colors"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Clean 3-Column Bottom Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20 pt-10 border-t border-white/10 text-sm text-[#94A0B2]">
          <div>
            <p className="text-xs text-white/50 mb-3">Office</p>
            <p className="text-[#F5F4EF]">
              Zarafa Towers, 3rd Floor, Kilimani, Nairobi
            </p>
          </div>

          <div>
            <p className="text-xs text-white/50 mb-3">Contact</p>
            <div className="flex flex-col gap-1.5">
              <a
                href="tel:+254700029360"
                className="text-[#F5F4EF] hover:text-[#C99E38] transition-colors"
              >
                +254 700 029 360
              </a>
              <a
                href="mailto:info@destinyadvertising.org"
                className="text-[#F5F4EF] hover:text-[#C99E38] transition-colors"
              >
                info@destinyadvertising.org
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94A0B2] hover:text-[#F5F4EF] transition-colors pt-1"
              >
                X (Twitter)
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs text-white/50 mb-3">Newsletter</p>
            <p className="mb-4 text-[#94A0B2]">
              Be the first to know what we are cooking for you!
            </p>

            {subscribed ? (
              <p className="text-sm text-[#C99E38]">
                Thank you. You&apos;re on our list.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-3">
                <label htmlFor="newsletter-input" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 border-b border-white/25 bg-transparent py-2 text-sm text-[#F5F4EF] placeholder:text-[#94A0B2]/60 focus:border-[#C99E38] focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-xs font-medium text-[#F5F4EF] hover:text-[#C99E38] transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 text-xs text-white/40">
          © 2026 Destiny Advertising Limited.
        </div>
      </div>
    </footer>
  );
}
