/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
          dark: '#080d0a',
          darker: '#040705',
          card: '#0d1510',
          cardHover: '#131e18',
          border: '#1a2b21',
          borderMuted: '#14211a',
        },
      },
      fontFamily: {
        /* next/font registers each face under a generated family name and
           exposes it through a CSS variable, so the variable has to come
           first — a literal 'Inter' never matches and silently falls back. */
        sans: [
          'var(--font-inter)',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        heading: [
          'var(--font-heading)',
          'var(--font-inter)',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        devanagari: [
          '"Noto Sans Devanagari"',
          'Nirmala UI',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};

