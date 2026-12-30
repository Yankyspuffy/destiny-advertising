'use client';

import { motion } from 'framer-motion';
import { CLIENT_LOGOS, MEDIA_PARTNER_LOGOS } from '@/data/content';

const EASE = [0.22, 1, 0.36, 1] as const;

export function PartnersWall() {
  return (
    <section
      id="partners"
      className="bg-[#F3F4F1] text-[#0A0D12] border-b border-[#0C2142]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* Tier 1: Real Clients */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2142]/60">
                Clients
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold tracking-[-0.035em] text-[#0C2142]">
                Trusted by the best in the game.
              </h2>
            </div>
            <p className="text-sm text-[#0A0D12]/65 max-w-sm">
              {CLIENT_LOGOS.length} brands across energy, agriculture, FMCG,
              real estate, and education.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-px bg-[#0C2142]/10 border border-[#0C2142]/10">
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.id}
                title={logo.name}
                className="group bg-white p-4 h-20 md:h-24 flex items-center justify-center overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-11 md:max-h-12 max-w-[85%] w-auto object-contain opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tier 2: Kenyan Media Buying Network */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="mt-16 md:mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0C2142]/60">
                Media Relationships
              </p>
              <h3 className="mt-2 font-display text-2xl md:text-4xl font-bold tracking-[-0.03em] text-[#0C2142]">
                Kenyan Media Buying Network.
              </h3>
            </div>
            <p className="text-sm text-[#0A0D12]/65 max-w-sm">
              Direct planning and negotiation relationships across{' '}
              {MEDIA_PARTNER_LOGOS.length} national and regional TV &amp; radio
              stations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-px bg-[#0C2142]/10 border border-[#0C2142]/10">
            {MEDIA_PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.id}
                title={logo.name}
                className="group bg-white p-4 h-20 flex items-center justify-center overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-10 md:max-h-11 max-w-[85%] w-auto object-contain opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
