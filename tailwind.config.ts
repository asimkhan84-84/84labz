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
        canvas: '#08080B',
        surface: {
          DEFAULT: '#101014',
          alt: '#16161C',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          hover: 'rgba(255,255,255,0.16)',
        },
        ink: {
          DEFAULT: '#F5F5F7',
          muted: '#9098A6',
          faint: '#5B616D',
        },
        accent: {
          violet: '#6E56CF',
          cyan: '#22D3EE',
        },
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        'dot-pattern':
          'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
        'brand-gradient': 'linear-gradient(90deg, #6E56CF 0%, #22D3EE 100%)',
        'brand-gradient-diagonal':
          'linear-gradient(135deg, #6E56CF 0%, #22D3EE 100%)',
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(110, 86, 207, 0.35)',
        'glow-cyan': '0 0 60px -10px rgba(34, 211, 238, 0.3)',
        card: '0 4px 24px -8px rgba(0,0,0,0.4)',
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
