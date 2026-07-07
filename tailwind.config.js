/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce5f2',
          200: '#bccde5',
          300: '#8faad2',
          400: '#5b80ba',
          500: '#3a62a0',
          600: '#2b4c85',
          700: '#243d6c',
          800: '#20345b',
          900: '#0d1b3e',
          950: '#081128',
        },
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        gold: {
          50: '#fdf9ec',
          100: '#faf0cd',
          200: '#f4df97',
          300: '#edc95f',
          400: '#e7b53a',
          500: '#d99c24',
          600: '#bc791c',
          700: '#96581b',
          800: '#7b461d',
          900: '#693a1d',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -6px rgba(13, 27, 62, 0.10)',
        lift: '0 12px 40px -12px rgba(13, 27, 62, 0.22)',
        glow: '0 0 40px -8px rgba(16, 185, 129, 0.45)',
      },
      backgroundImage: {
        'hero-mesh':
          'radial-gradient(at 20% 25%, rgba(16,185,129,0.18) 0px, transparent 50%), radial-gradient(at 80% 15%, rgba(231,181,58,0.14) 0px, transparent 50%), radial-gradient(at 60% 80%, rgba(58,98,160,0.25) 0px, transparent 55%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
