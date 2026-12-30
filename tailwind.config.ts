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
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: '#0C2142',
        'navy-light': '#14376D',
        citron: '#BDBF32',
        'citron-bright': '#D4D63B',
        ink: '#0A0D12',
        mist: '#F3F4F1',
      },
    },
  },
  plugins: [],
};

export default config;
