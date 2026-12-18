'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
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
        selectedChannels.length > 0 ? selectedChannels.join(', ') : 'General'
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
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#08111F]/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full max-w-lg overflow-y-auto bg-white text-[#08111F] p-8 sm:p-10 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#08111F]/10">
              <div>
                <p className="text-xs text-[#C99E38] font-medium">
                  Destiny Advertising · Nairobi
                </p>
                <h2
                  id="brief-drawer-title"
                  className="mt-1.5 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#08111F]"
                >
                  Start a conversation.
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close campaign brief drawer"
                className="inline-flex h-10 w-10 items-center justify-center text-[#08111F]/70 hover:text-[#08111F] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="mt-10 space-y-6">
                <p className="font-mono text-xs text-[#C99E38]">
                  Reference {submittedRef}
                </p>
                <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#08111F]">
                  Thank you, {name || 'Partner'}.
                </h3>
                <p className="text-[15px] leading-relaxed text-[#5E6673]">
                  We have received your campaign brief for{' '}
                  <span className="text-[#08111F] font-medium">
                    {organization || 'your organization'}
                  </span>
                  . Our Kilimani strategy desk will reach out shortly, or you can
                  continue directly via WhatsApp below.
                </p>

                <div className="pt-4 flex flex-col gap-3">
                  <a
                    href={`https://wa.me/254700029360?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#08111F] text-[#F5F4EF] hover:bg-[#C99E38] hover:text-[#08111F] px-6 py-3.5 text-sm font-medium transition-colors"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center border border-[#08111F]/20 px-6 py-3 text-sm font-medium text-[#08111F] hover:border-[#08111F] transition-colors"
                  >
                    Return to site
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="brief-org"
                    className="block text-xs text-[#5E6673] mb-2"
                  >
                    Brand / Organization *
                  </label>
                  <input
                    id="brief-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Your company or organization"
                    className="w-full border border-[#08111F]/18 bg-[#F5F4EF]/40 px-4 py-3 text-sm text-[#08111F] placeholder:text-[#5E6673]/60 focus:border-[#08111F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-objective"
                    className="block text-xs text-[#5E6673] mb-2"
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
                    className="w-full border border-[#08111F]/18 bg-[#F5F4EF]/40 px-4 py-3 text-sm text-[#08111F] placeholder:text-[#5E6673]/60 focus:border-[#08111F] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs text-[#5E6673] mb-2.5">
                    Channels
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {BRIEF_CHANNELS.map((channel) => {
                      const active = selectedChannels.includes(channel);
                      return (
                        <button
                          key={channel}
                          type="button"
                          onClick={() => toggleChannel(channel)}
                          className={`flex items-center justify-between gap-2 border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#08111F] bg-[#08111F] text-[#F5F4EF]'
                              : 'border-[#08111F]/15 bg-white text-[#08111F] hover:border-[#08111F]'
                          }`}
                        >
                          <span className="truncate">{channel}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#C99E38]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-[#5E6673] mb-2.5">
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
                          className={`border px-2.5 py-2.5 text-center text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#08111F] bg-[#08111F] text-[#F5F4EF]'
                              : 'border-[#08111F]/15 bg-white text-[#08111F] hover:border-[#08111F]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block text-xs text-[#5E6673] mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-[#08111F]/18 bg-[#F5F4EF]/40 px-4 py-3 text-sm text-[#08111F] placeholder:text-[#5E6673]/60 focus:border-[#08111F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-contact"
                      className="block text-xs text-[#5E6673] mb-2"
                    >
                      Email / Phone *
                    </label>
                    <input
                      id="brief-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@company.co.ke"
                      className="w-full border border-[#08111F]/18 bg-[#F5F4EF]/40 px-4 py-3 text-sm text-[#08111F] placeholder:text-[#5E6673]/60 focus:border-[#08111F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#08111F] text-[#F5F4EF] hover:bg-[#C99E38] hover:text-[#08111F] px-6 py-3.5 text-sm font-medium transition-colors"
                  >
                    <span>Submit brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={`https://wa.me/254700029360?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center border border-[#08111F]/18 px-6 py-3 text-xs font-medium text-[#08111F] hover:border-[#08111F] transition-colors"
                  >
                    WhatsApp direct (+254 700 029 360)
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
