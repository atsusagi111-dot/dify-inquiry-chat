/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pastel: {
          50: '#FFF5F7',
          100: '#FFE9EE',
          200: '#FADADD',
          300: '#F8C8DC',
          400: '#F4A7C0',
          500: '#E884A8',
          600: '#D8658C',
        },
      },
      fontFamily: {
        sans: ['"Zen Maru Gothic"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 6px 20px -8px rgba(216, 101, 140, 0.25)',
        'soft-lg': '0 12px 32px -10px rgba(216, 101, 140, 0.30)',
        bubble: '0 4px 12px -4px rgba(216, 101, 140, 0.20)',
      },
      keyframes: {
        'bubble-in': {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'blink': {
          '0%, 80%, 100%': { opacity: '0.25', transform: 'translateY(0)' },
          '40%': { opacity: '1', transform: 'translateY(-3px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'bubble-in': 'bubble-in 0.35s ease-out',
        blink: 'blink 1.4s infinite both',
        'fade-in': 'fade-in 0.5s ease-out',
      },
    },
  },
  plugins: [],
};
