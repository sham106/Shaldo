import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#003366',
          deep: '#002247',
          soft: '#EBF1F7',
        },
        healthcare: {
          DEFAULT: '#0D7377',
          dark: '#0A5C60',
          tint: '#EAF5F5',
        },
        gold: {
          DEFAULT: '#C8963E',
          hover: '#B5842E',
          text: '#8A5E14',
          tint: '#FBF6EC',
        },
        canvas: '#FAFBFD',
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F2F5F9',
        },
        ink: {
          DEFAULT: '#0B192C',
          muted: '#475569',
          subtle: '#64748B',
        },
        hairline: '#E2E8F0',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      maxWidth: {
        container: '1240px',
      },
    },
  },
  plugins: [],
};

export default config;
