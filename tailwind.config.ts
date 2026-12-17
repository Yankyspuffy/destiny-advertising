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
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#F6F5F0',
        navy: '#0A1628',
        'navy-elevated': '#10203A',
        gold: '#D4A73C',
        'gold-hover': '#E2BA57',
        'muted-light': '#525E70',
        'muted-dark': '#9BA8BC',
      },
    },
  },
  plugins: [],
};

export default config;
