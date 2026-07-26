import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F8FAFC',
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F3F4F6',
        },
        border: {
          DEFAULT: 'rgba(15,23,42,0.06)',
          hover: 'rgba(15,23,42,0.12)',
        },
        ink: {
          DEFAULT: '#0F1724',
          muted: '#475569',
          faint: '#64748B',
        },
        accent: {
          violet: '#7C3AED',
          cyan: '#06B6D4',
        },
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)',
        'dot-pattern':
          'radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)',
        'brand-gradient': 'linear-gradient(90deg, #7C3AED 0%, #06B6D4 100%)',
        'brand-gradient-diagonal':
          'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
      },
      boxShadow: {
        glow: '0 6px 30px -8px rgba(124, 58, 237, 0.12)',
        'glow-cyan': '0 6px 30px -8px rgba(6, 182, 212, 0.08)',
        card: '0 8px 30px -12px rgba(2,6,23,0.06)',
      },
      animation: {
        'spin-slow': 'spin 30s linear infinite',
        float: 'float 8s ease-in-out infinite',
        'float-delayed': 'float 10s ease-in-out infinite 1s',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
