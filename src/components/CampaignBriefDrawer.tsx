'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import { BRIEF_CHANNELS, TIMELINES } from '@/data/content';
import { useSmoothScroll } from './SmoothScrollProvider';

interface CampaignBriefDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialChannels?: string[];
}

export function CampaignBriefDrawer({
  isOpen,
  onClose,
  initialChannels = [],
}: CampaignBriefDrawerProps) {
  const [organization, setOrganization] = useState('');
  const [objective, setObjective] = useState('');
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(isOpen);
    if (isOpen) {
      setSelectedChannels(initialChannels);
      setSubmittedRef(null);
    }
    return () => {
      setLocked(false);
    };
  }, [isOpen, initialChannels, setLocked]);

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
    const ref = `DA-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ref);
  };

  const whatsappText = encodeURIComponent(
    `Hello Destiny Advertising,\n` +
      `Organization: ${organization || 'N/A'}\n` +
      `Objective: ${objective || 'N/A'}\n` +
      `Channels: ${
        selectedChannels.length > 0 ? selectedChannels.join(', ') : 'TBD'
      }\n` +
      `Timeline: ${timeline}\n` +
      `Name: ${name || 'Prospective Partner'}${contact ? ` (${contact})` : ''}`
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
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E0E10]/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full max-w-lg overflow-y-auto bg-white text-[#0E0E10] p-7 sm:p-10 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#0E0E10]/12">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8860B] font-semibold">
                  CAMPAIGN BRIEF · NAIROBI
                </p>
                <h2
                  id="brief-drawer-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0E0E10]"
                >
                  Make that Move<span className="text-[#F2B705]">.</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close brief drawer"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#0E0E10]/20 text-[#0E0E10] hover:bg-[#0E0E10] hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="mt-8 space-y-5">
                <p className="font-mono text-xs font-semibold text-[#B8860B]">
                  REFERENCE {submittedRef}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
                  Thank you, {name || 'Partner'}.
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#0E0E10]/70">
                  Your campaign brief for{' '}
                  <strong className="text-[#0E0E10]">
                    {organization || 'your organization'}
                  </strong>{' '}
                  is logged with our Kilimani team. Forward it straight to
                  WhatsApp below for immediate scheduling.
                </p>

                <div className="pt-4 flex flex-col gap-3">
                  <a
                    href={`https://wa.me/254700029360?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#0E0E10] text-[#F4F1EA] hover:bg-[#F2B705] hover:text-[#0E0E10] font-mono text-xs font-semibold uppercase tracking-[0.12em] px-6 py-4 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Brief via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center border border-[#0E0E10]/20 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#0E0E10] hover:border-[#0E0E10]"
                  >
                    Return to site
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="brief-org"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#0E0E10]/60 mb-1.5"
                  >
                    Brand / Organization *
                  </label>
                  <input
                    id="brief-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Your company or brand"
                    className="w-full border border-[#0E0E10]/20 bg-[#F4F1EA]/40 px-3.5 py-2.5 text-sm text-[#0E0E10] focus:border-[#0E0E10] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-objective"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#0E0E10]/60 mb-1.5"
                  >
                    Campaign Objective *
                  </label>
                  <textarea
                    id="brief-objective"
                    rows={3}
                    required
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    placeholder="Tell us what you want to accomplish"
                    className="w-full border border-[#0E0E10]/20 bg-[#F4F1EA]/40 px-3.5 py-2.5 text-sm text-[#0E0E10] focus:border-[#0E0E10] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#0E0E10]/60 mb-2">
                    Channels
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {BRIEF_CHANNELS.map((ch) => {
                      const active = selectedChannels.includes(ch);
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => toggleChannel(ch)}
                          className={`flex items-center justify-between gap-2 border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#0E0E10] bg-[#0E0E10] text-[#F4F1EA]'
                              : 'border-[#0E0E10]/15 bg-white text-[#0E0E10] hover:border-[#0E0E10]'
                          }`}
                        >
                          <span className="truncate">{ch}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#F2B705]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#0E0E10]/60 mb-2">
                    Target Timeline
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {TIMELINES.map((option) => {
                      const active = timeline === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTimeline(option)}
                          className={`border px-2.5 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.06em] transition-colors ${
                            active
                              ? 'border-[#0E0E10] bg-[#0E0E10] text-[#F2B705]'
                              : 'border-[#0E0E10]/15 bg-white text-[#0E0E10] hover:border-[#0E0E10]'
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
                      htmlFor="brief-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#0E0E10]/60 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-[#0E0E10]/20 bg-[#F4F1EA]/40 px-3.5 py-2.5 text-sm text-[#0E0E10] focus:border-[#0E0E10] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-contact"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#0E0E10]/60 mb-1.5"
                    >
                      Email / Phone *
                    </label>
                    <input
                      id="brief-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@brand.co.ke"
                      className="w-full border border-[#0E0E10]/20 bg-[#F4F1EA]/40 px-3.5 py-2.5 text-sm text-[#0E0E10] focus:border-[#0E0E10] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#0E0E10] text-[#F4F1EA] hover:bg-[#F2B705] hover:text-[#0E0E10] font-mono text-xs font-semibold uppercase tracking-[0.14em] px-6 py-4 transition-colors"
                  >
                    <span>Submit Brief</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a
                    href={`https://wa.me/254700029360?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 border border-[#0E0E10]/20 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#0E0E10] hover:border-[#0E0E10] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    <span>WhatsApp Direct (+254 700 029 360)</span>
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
