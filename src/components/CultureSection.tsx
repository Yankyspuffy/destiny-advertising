'use client';

import React from 'react';

export function CultureSection() {
  return (
    <section
      id="culture"
      className="py-16 md:py-24 border-y border-[#08111F]/10"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        <blockquote className="font-serif text-3xl md:text-5xl leading-[1.15] tracking-[-0.01em] text-[#08111F] max-w-4xl">
          &ldquo;We work to inspire them and produce work that is bold,
          memorable and relevant. Work that elevates the brand experience and
          gets our clients talked about.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
