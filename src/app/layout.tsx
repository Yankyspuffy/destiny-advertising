import type { Metadata } from 'next';
import { Inter_Tight, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Destiny Advertising Limited — Nairobi, Kenya',
  description:
    'We help businesses to co-create memorable experiences that scale their solutions to a wider audience. TV, Radio, Out of Home, Roadshows, Digital, Branding, and Strategy in Kilimani, Nairobi.',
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
    title: 'Destiny Advertising Limited — Make your advertising move with us.',
    description:
      'We deliver bold brand experiences across Africa because businesses thrive when people relate.',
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
      className={`${interTight.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-white text-[#0A0D12] font-sans antialiased overflow-x-clip">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
