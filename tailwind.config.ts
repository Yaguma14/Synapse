import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/styles/**/*.{ts,tsx,css}',
  ],
  theme: {
    extend: {
      colors: {
        brand: '#C8102E',
        brandDark: '#A10E24',
        brandLight: '#FCE6E8',
        ccbBlack: '#2B2B2B',
        ccbGray: '#6B7280',
        grayLight: '#F4F4F4',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      boxShadow: {
        soft: '0 4px 24px -8px rgba(0,0,0,0.35)'
      }
    },
  },
  plugins: [],
};

export default config;


