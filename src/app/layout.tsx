import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { CustomCursor } from '@/components/CustomCursor';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Destiny Advertising Limited | Make Your Advertising Move — Nairobi, Kenya',
  description:
    'We help businesses to co-create memorable experiences that scale their solutions to a wider audience. Strategy-led TV, Radio, Out of Home, Digital, Branding & Consultancy in Nairobi, Kenya.',
  keywords: [
    'Destiny Advertising Limited',
    'Advertising Agency Nairobi',
    'Media Buying Kenya',
    'Out of Home Advertising Kenya',
    'Radio Advertising Nairobi',
    'TV Campaigns Kenya',
    'Brand Strategy East Africa',
  ],
  openGraph: {
    title: 'Destiny Advertising Limited | Make Your Advertising Move',
    description:
      'High-impact advertising, media buying, experiential activations, and brand strategy headquartered in Kilimani, Nairobi.',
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
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-[#06090F] text-white font-sans antialiased overflow-x-clip">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
