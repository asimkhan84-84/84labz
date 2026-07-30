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
        canvas: '#F7F9FC',
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#F0F4F8',
          elevated: '#FFFFFF',
          soft: '#EEF4FF',
          dark: '#14213D',
        },
        border: {
          DEFAULT: '#DCE3EC',
          hover: '#C8D2DF',
          strong: '#C8D2DF',
          inverse: '#34435F',
        },
        ink: {
          DEFAULT: '#14213D',
          muted: '#5F6B7A',
          faint: '#617084',
          inverse: '#FFFFFF',
          inverseMuted: '#C5CDDA',
          inverseFaint: '#95A5BA',
        },
        accent: {
          DEFAULT: '#356AE6',
          hover: '#2856C7',
          secondary: '#26A69A',
          secondaryHover: '#69D0C7',
          tertiary: '#8B7CF6',
        },
        success: '#2E9D68',
        warning: '#D98C2B',
        error: '#C94C4C',
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      boxShadow: {
        soft: '0 8px 24px -14px rgba(20,33,61,0.16)',
        card: '0 18px 44px -30px rgba(20,33,61,0.24)',
        medium: '0 20px 55px -28px rgba(20,33,61,0.3)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
