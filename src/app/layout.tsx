import type { Metadata } from 'next';
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Destiny Advertising Limited — Nairobi, Kenya',
  description:
    'Full-service advertising agency in Kilimani, Nairobi. We help businesses co-create memorable experiences across TV, Radio, Out of Home, Roadshows, Digital, Branding, and Strategy.',
  keywords: [
    'Destiny Advertising Limited',
    'Advertising Agency Nairobi',
    'Media Buying Kenya',
    'Out of Home Advertising Kenya',
    'Radio Advertising Nairobi',
    'TV Campaigns Kenya',
    'Brand Activations East Africa',
  ],
  openGraph: {
    title: 'Destiny Advertising Limited — Make your advertising move.',
    description:
      'Independent strategy, broadcast media buying, outdoor campaigns, and experiential activations across Kenya.',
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
      className={`${bricolageGrotesque.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F4F1EA] text-[#0E0E10] font-sans antialiased overflow-x-clip">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
