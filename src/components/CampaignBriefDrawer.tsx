'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { BRIEF_CHANNELS, BriefPrefill, TIMELINES } from '@/data/content';
import { useSmoothScroll } from './SmoothScrollProvider';

interface CampaignBriefDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: BriefPrefill;
}

export function CampaignBriefDrawer({
  isOpen,
  onClose,
  prefill,
}: CampaignBriefDrawerProps) {
  const [brandName, setBrandName] = useState('');
  const [headline, setHeadline] = useState('');
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(isOpen);
    if (isOpen) {
      setBrandName(prefill?.brandName ?? '');
      setHeadline(prefill?.headline ?? '');
      setSelectedChannels(prefill?.channels ?? []);
      setSubmittedRef(null);
    }
    return () => {
      setLocked(false);
    };
  }, [isOpen, prefill, setLocked]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const toggleChannel = (channel: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channel)
        ? prev.filter((c) => c !== channel)
        : [...prev, channel]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `DA-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Destiny Advertising! I'd like to launch a campaign brief.\n` +
      `Brand: ${brandName || 'N/A'}\n` +
      `Headline / Objective: ${headline || 'N/A'}\n` +
      `Channels: ${
        selectedChannels.length > 0 ? selectedChannels.join(', ') : 'TBD'
      }\n` +
      `Timeline: ${timeline}\n` +
      `Contact: ${contactName || 'Prospective Client'}${
        contactInfo ? ` (${contactInfo})` : ''
      }`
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
            className="fixed inset-0 bg-[#0A1628]/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="relative z-10 h-full w-full max-w-lg overflow-y-auto bg-[#F6F5F0] text-[#0A1628] border-l border-[#0A1628]/15 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0A1628]/14 pb-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A73C]">
                  CAMPAIGN BRIEF DESK
                </span>
                <h2
                  id="brief-drawer-title"
                  className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A1628]"
                >
                  Make that Move<span className="text-[#D4A73C]">.</span>
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#525E70]">
                  Share your objectives. Our Kilimani team responds within one
                  business day.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close campaign brief drawer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-[#0A1628]/20 bg-white text-[#0A1628] hover:border-[#0A1628]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedRef ? (
              <div className="mt-8 border border-[#0A1628]/15 bg-white p-7">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-[#0A1628] text-[#D4A73C]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A73C]">
                  BRIEF LOGGED · REF {submittedRef}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0A1628]">
                  Thank you, {contactName || 'Partner'}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525E70]">
                  We&apos;ve captured your brief for{' '}
                  <strong className="text-[#0A1628]">
                    {brandName || 'your brand'}
                  </strong>
                  {selectedChannels.length > 0
                    ? ` across ${selectedChannels.join(', ')}`
                    : ''}
                  . Send it directly via WhatsApp below for immediate priority
                  scheduling.
                </p>

                <div className="mt-6 space-y-2 border-t border-[#0A1628]/12 pt-4 font-mono text-xs text-[#525E70]">
                  <div className="flex justify-between gap-4">
                    <span>BRAND:</span>
                    <span className="text-[#0A1628] font-semibold">
                      {brandName || '—'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>TIMELINE:</span>
                    <span className="text-[#0A1628] font-semibold">
                      {timeline}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>CONTACT:</span>
                    <span className="text-[#0A1628] font-semibold">
                      {contactInfo}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={`https://wa.me/254700029360?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#0A1628] hover:bg-[#D4A73C] hover:text-[#0A1628] px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>SEND BRIEF VIA WHATSAPP</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex w-full items-center justify-center rounded-none border border-[#0A1628]/20 bg-[#F6F5F0] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A1628] hover:border-[#0A1628]"
                  >
                    RETURN TO SITE
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="brief-brand-name"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#525E70]"
                  >
                    Brand / Organization Name *
                  </label>
                  <input
                    id="brief-brand-name"
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g. iPulse24 / Apollo Agriculture"
                    className="mt-1.5 w-full rounded-none border border-[#0A1628]/20 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0A1628] placeholder:text-[#525E70]/60 focus:border-[#0A1628] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-headline"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#525E70]"
                  >
                    Campaign Headline / Objective *
                  </label>
                  <textarea
                    id="brief-headline"
                    rows={2}
                    required
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="What do you want to accomplish across Kenya?"
                    className="mt-1.5 w-full rounded-none border border-[#0A1628]/20 bg-white px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-[#525E70]/60 focus:border-[#0A1628] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#525E70]">
                    Select Channels
                  </span>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {BRIEF_CHANNELS.map((channel) => {
                      const active = selectedChannels.includes(channel);
                      return (
                        <button
                          key={channel}
                          type="button"
                          onClick={() => toggleChannel(channel)}
                          className={`flex items-center justify-between gap-2 rounded-none border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#0A1628] bg-[#0A1628] text-white'
                              : 'border-[#0A1628]/18 bg-white text-[#0A1628] hover:border-[#0A1628]'
                          }`}
                        >
                          <span className="truncate">{channel}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#D4A73C]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#525E70]">
                    Target Launch Timeline
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {TIMELINES.map((option) => {
                      const active = timeline === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTimeline(option)}
                          className={`rounded-none border px-2.5 py-2.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                            active
                              ? 'border-[#0A1628] bg-[#0A1628] text-[#D4A73C]'
                              : 'border-[#0A1628]/18 bg-white text-[#0A1628] hover:border-[#0A1628]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="brief-contact-name"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#525E70]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="brief-contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Amina Wanjiku"
                      className="mt-1.5 w-full rounded-none border border-[#0A1628]/20 bg-white px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-[#525E70]/60 focus:border-[#0A1628] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-contact-info"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#525E70]"
                    >
                      Work Email or Phone *
                    </label>
                    <input
                      id="brief-contact-info"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="amina@brand.co.ke"
                      className="mt-1.5 w-full rounded-none border border-[#0A1628]/20 bg-white px-3.5 py-2.5 text-sm text-[#0A1628] placeholder:text-[#525E70]/60 focus:border-[#0A1628] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-none bg-[#0A1628] hover:bg-[#D4A73C] hover:text-[#0A1628] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>SUBMIT CAMPAIGN BRIEF</span>
                  </button>

                  <a
                    href={`https://wa.me/254700029360?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-none border border-[#0A1628]/20 bg-white hover:border-[#0A1628] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A1628] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    <span>WHATSAPP DIRECT (+254 700 029 360)</span>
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
