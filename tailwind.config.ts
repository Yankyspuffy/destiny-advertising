import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: '#07101E',
        'slate-navy': '#0E1B30',
        alabaster: '#F7F6F2',
        gold: '#E5B94C',
        champagne: '#F5D67B',
        ink: '#0A1628',
        muted: '#94A3B8',
      },
      boxShadow: {
        gold: '0 0 40px -10px rgba(229, 185, 76, 0.35)',
        'gold-sm': '0 0 20px -6px rgba(229, 185, 76, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
