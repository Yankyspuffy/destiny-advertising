import type { Metadata } from 'next';
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Destiny Advertising Limited — Nairobi, Kenya',
  description:
    'We help businesses co-create memorable experiences that scale their solutions to a wider audience. Strategy, media buying, experiential activations, and brand craft in Nairobi.',
  keywords: [
    'Destiny Advertising Limited',
    'Advertising Agency Nairobi',
    'Media Buying Kenya',
    'Out of Home Advertising Kenya',
    'Radio Advertising Nairobi',
    'TV Campaigns Kenya',
  ],
  openGraph: {
    title: 'Destiny Advertising Limited — Make your advertising move.',
    description:
      'Independent advertising, media buying, and brand strategy headquartered in Kilimani, Nairobi.',
    type: 'website',
    locale: 'en_KE',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#0B1F3A] text-white font-sans antialiased overflow-x-clip">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
