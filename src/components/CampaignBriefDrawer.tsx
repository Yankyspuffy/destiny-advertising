'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import {
  BRIEF_CHANNELS,
  BriefChannel,
  TIMELINES,
} from '@/data/content';

interface CampaignBriefDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialChannels?: BriefChannel[];
}

export function CampaignBriefDrawer({
  isOpen,
  onClose,
  initialChannels = [],
}: CampaignBriefDrawerProps) {
  const [selectedChannels, setSelectedChannels] = useState<BriefChannel[]>([]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedChannels(initialChannels.length > 0 ? initialChannels : []);
      setSubmittedRef(null);
    }
  }, [isOpen, initialChannels]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const toggleChannel = (channel: BriefChannel) => {
    setSelectedChannels((prev) =>
      prev.includes(channel)
        ? prev.filter((c) => c !== channel)
        : [...prev, channel]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `DA-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const whatsappText = encodeURIComponent(
    `Hello Destiny Advertising, I'd like to discuss a campaign brief.${
      selectedChannels.length > 0
        ? ` Channels: ${selectedChannels.join(', ')}.`
        : ''
    }${company ? ` Company: ${company}.` : ''}`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#07101E]/80 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-[#07101E] text-white border-l border-white/15 p-6 sm:p-9 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
                  CAMPAIGN BRIEF DESK
                </span>
                <h2
                  id="brief-drawer-title"
                  className="mt-2 font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-white"
                >
                  Make that Move<span className="text-[#E5B94C]">.</span>
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#94A3B8]">
                  Tell us what you want to accomplish. Our Nairobi strategy team
                  responds within one business day.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close campaign brief drawer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-white/15 bg-[#0E1B30] text-white hover:border-[#E5B94C] hover:text-[#E5B94C] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedRef ? (
              <div className="mt-10 border border-[#E5B94C]/40 bg-[#0E1B30] p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#E5B94C]/40 bg-[#E5B94C]/10 text-[#F5D67B]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5B94C]">
                  Brief Received · {submittedRef}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-white">
                  Thank you, {name || 'Partner'}.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  Your campaign brief has been logged with our Kilimani strategy
                  desk
                  {selectedChannels.length > 0
                    ? ` covering ${selectedChannels.join(', ')}`
                    : ''}
                  . We will reach out at{' '}
                  <span className="text-white font-medium">
                    {email || 'your email'}
                  </span>{' '}
                  shortly.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/254700029360?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-none bg-[#25D366] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#07101E] hover:brightness-110 transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-none border border-white/15 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:border-[#E5B94C]"
                  >
                    Return to Site
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                {/* Channel Selector */}
                <div>
                  <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#CBD5E1]">
                    Desired Channels
                  </label>
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {BRIEF_CHANNELS.map((channel) => {
                      const active = selectedChannels.includes(channel);
                      return (
                        <button
                          key={channel}
                          type="button"
                          onClick={() => toggleChannel(channel)}
                          className={`flex items-center justify-between gap-2 rounded-none border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                            active
                              ? 'border-[#E5B94C] bg-[#E5B94C]/15 text-[#F5D67B]'
                              : 'border-white/10 bg-[#0E1B30]/70 text-[#94A3B8] hover:border-white/30 hover:text-white'
                          }`}
                        >
                          <span className="truncate">{channel}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Selector */}
                <div>
                  <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#CBD5E1]">
                    Target Launch Timeline
                  </label>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {TIMELINES.map((option) => {
                      const active = timeline === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTimeline(option)}
                          className={`rounded-none border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                            active
                              ? 'border-[#E5B94C] bg-[#E5B94C]/15 text-[#F5D67B]'
                              : 'border-white/10 bg-[#0E1B30]/70 text-[#94A3B8] hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block text-xs font-medium text-[#94A3B8]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amina Wanjiku"
                      className="mt-1.5 w-full rounded-none border border-white/15 bg-[#0E1B30] px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#E5B94C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-company"
                      className="block text-xs font-medium text-[#94A3B8]"
                    >
                      Company / Brand *
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Savannah FinTech Ltd"
                      className="mt-1.5 w-full rounded-none border border-white/15 bg-[#0E1B30] px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#E5B94C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block text-xs font-medium text-[#94A3B8]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="amina@brand.co.ke"
                      className="mt-1.5 w-full rounded-none border border-white/15 bg-[#0E1B30] px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#E5B94C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-phone"
                      className="block text-xs font-medium text-[#94A3B8]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="mt-1.5 w-full rounded-none border border-white/15 bg-[#0E1B30] px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#E5B94C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-details"
                    className="block text-xs font-medium text-[#94A3B8]"
                  >
                    Campaign Objectives &amp; Target Audience *
                  </label>
                  <textarea
                    id="brief-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your numbers, target counties/regions, product launch goals, or key KPIs..."
                    className="mt-1.5 w-full rounded-none border border-white/15 bg-[#0E1B30] px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#E5B94C] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#E5B94C] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#07101E] hover:bg-[#F5D67B] transition-colors"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Submit Campaign Brief</span>
                  </button>

                  <a
                    href={`https://wa.me/254700029360?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-none border border-[#25D366]/45 bg-[#25D366]/10 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ADE80] hover:bg-[#25D366]/20 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Quick-Chat on WhatsApp (+254 700 029 360)</span>
                  </a>
                </div>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
