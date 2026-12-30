'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, X } from 'lucide-react';
import { AGENCY_COPY, BRIEF_CHANNELS, TIMELINES } from '@/data/content';

interface CampaignBriefDrawerProps {
  isOpen: boolean;
  preselectedChannels: string[];
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function CampaignBriefDrawer({
  isOpen,
  preselectedChannels,
  onClose,
}: CampaignBriefDrawerProps) {
  const [brand, setBrand] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const valid = preselectedChannels.filter((c) =>
        BRIEF_CHANNELS.includes(c)
      );
      if (valid.length > 0) {
        setSelectedChannels(valid);
      }
      setSubmitted(false);
    }
  }, [isOpen, preselectedChannels]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const toggleChannel = (channel: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channel)
        ? prev.filter((item) => item !== channel)
        : [...prev, channel]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    [
      `Hello Destiny Advertising,`,
      brand ? `Brand: ${brand}` : '',
      name ? `Name: ${name}` : '',
      contact ? `Contact: ${contact}` : '',
      selectedChannels.length > 0
        ? `Channels: ${selectedChannels.join(', ')}`
        : '',
      `Timeline: ${timeline}`,
      details ? `Objective: ${details}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  const whatsappHref = `${AGENCY_COPY.contact.whatsappBase}?text=${whatsappText}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Campaign brief drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0D12]/60 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: EASE }}
            className="relative z-10 w-full max-w-lg bg-white h-full overflow-y-auto border-l border-[#0C2142]/15 flex flex-col"
          >
            <div className="sticky top-0 z-10 bg-white border-b border-[#0C2142]/12 px-6 md:px-8 py-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2142]/65">
                Start a Campaign Brief
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close campaign brief drawer"
                className="w-10 h-10 border border-[#0C2142]/15 flex items-center justify-center text-[#0C2142] hover:bg-[#0C2142] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col">
              {submitted ? (
                <div className="flex-1 flex flex-col justify-center">
                  <div className="w-12 h-12 bg-[#BDBF32] text-[#0C2142] flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-[#0C2142]">
                    Brief received.
                  </h2>
                  <p className="mt-3 text-base text-[#0A0D12]/75 leading-relaxed">
                    Thank you{name ? `, ${name}` : ''}. Our team in Kilimani
                    will review your brief and follow up promptly. For a faster
                    response, send it directly to us on WhatsApp.
                  </p>

                  <div className="mt-6 border border-[#0C2142]/12 bg-[#F3F4F1] p-5 text-sm space-y-2 text-[#0A0D12]/80">
                    {brand && (
                      <p>
                        <strong className="text-[#0C2142]">Brand:</strong>{' '}
                        {brand}
                      </p>
                    )}
                    <p>
                      <strong className="text-[#0C2142]">Timeline:</strong>{' '}
                      {timeline}
                    </p>
                    {selectedChannels.length > 0 && (
                      <p>
                        <strong className="text-[#0C2142]">Channels:</strong>{' '}
                        {selectedChannels.join(', ')}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 space-y-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full h-13 py-3.5 bg-[#0C2142] text-white hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors font-semibold text-sm flex items-center justify-center gap-2.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Brief via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full h-12 border border-[#0C2142]/20 text-[#0C2142] hover:border-[#0C2142] text-sm font-semibold transition-colors"
                    >
                      Back to Website
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
                  <div>
                    <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0C2142]">
                      Make your move.
                    </h2>
                    <p className="mt-2 text-sm text-[#0A0D12]/65 leading-relaxed">
                      Tell us in your language what you want to accomplish.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#0C2142] mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Mwangi"
                        className="w-full h-11 px-3.5 border border-[#0C2142]/20 focus:border-[#0C2142] outline-none text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#0C2142] mb-2">
                        Brand / Company
                      </label>
                      <input
                        type="text"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder="Organization name"
                        className="w-full h-11 px-3.5 border border-[#0C2142]/20 focus:border-[#0C2142] outline-none text-sm bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#0C2142] mb-2">
                      Work Email or Phone *
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="name@company.co.ke or +254..."
                      className="w-full h-11 px-3.5 border border-[#0C2142]/20 focus:border-[#0C2142] outline-none text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#0C2142] mb-2">
                      Select Channels
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {BRIEF_CHANNELS.map((channel) => {
                        const active = selectedChannels.includes(channel);
                        return (
                          <button
                            key={channel}
                            type="button"
                            onClick={() => toggleChannel(channel)}
                            className={`text-left px-3 py-2.5 text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-[#0C2142] text-white border-[#0C2142]'
                                : 'bg-[#F3F4F1] text-[#0C2142] border-[#0C2142]/15 hover:border-[#0C2142]'
                            }`}
                          >
                            {channel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#0C2142] mb-2">
                      Target Timeline
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {TIMELINES.map((item) => {
                        const active = timeline === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTimeline(item)}
                            className={`px-3 py-2.5 text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-[#BDBF32] text-[#0C2142] border-[#BDBF32]'
                                : 'bg-white text-[#0C2142] border-[#0C2142]/15 hover:border-[#0C2142]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#0C2142] mb-2">
                      Project Objective
                    </label>
                    <textarea
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Campaign goals, target regions, or launch details..."
                      className="w-full p-3.5 border border-[#0C2142]/20 focus:border-[#0C2142] outline-none text-sm bg-white resize-none"
                    />
                  </div>

                  <div className="mt-auto pt-4 space-y-2.5">
                    <button
                      type="submit"
                      className="w-full h-13 py-3.5 bg-[#0C2142] text-white hover:bg-[#BDBF32] hover:text-[#0C2142] transition-colors font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <span>Submit Campaign Brief</span>
                      <span aria-hidden="true">→</span>
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full h-11 border border-[#0C2142]/20 text-[#0C2142] hover:border-[#0C2142] transition-colors text-xs font-semibold flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Or chat directly on WhatsApp ({AGENCY_COPY.contact.phoneDisplay})</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
