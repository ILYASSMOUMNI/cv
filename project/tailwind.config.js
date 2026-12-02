/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Foreground palette for the animated background
        dm: {
          bg:        '#000005',
          surface:   '#0e121a',
          card:      '#151a24',
          border:    '#333d4e',
          'border-bright': '#536278',
          accent:    '#a7bedb',
          purple:    '#cc44ff',
          text:      '#f2f4f7',
          'text-dim': '#c0c8d4',
          'text-muted': '#a0adbf',
          emerald:   '#8cc7ad',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-very-slow': 'spin-very-slow 20s linear infinite',
        'pulse-slow': 'pulse-slow 6s ease-in-out infinite',
        'blink': 'blink 1.1s step-start infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        'spin-very-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        'blink': {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
