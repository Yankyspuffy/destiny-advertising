import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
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
  title: 'Destiny Advertising Limited | Make Your Advertising Move — Nairobi, Kenya',
  description:
    'We help businesses to co-create memorable experiences that scale their solutions to a wider audience. TV, Radio, Out of Home, Digital, Branding & Consultancy in Nairobi, Kenya.',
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
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F6F5F0] text-[#0A1628] font-sans antialiased overflow-x-clip">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
