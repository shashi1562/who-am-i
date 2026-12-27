/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      screens: {
        xs: '380px',
      },
      colors: {
        ink: {
          900: '#120705',
          800: '#1C0D09',
          700: '#2A1511',
          600: '#3D201A',
        },
        marigold: {
          DEFAULT: '#F7A81B',
          light: '#FFC93C',
          deep: '#D97B06',
        },
        sindoor: {
          DEFAULT: '#E23E2E',
          deep: '#A8231C',
          light: '#FF6A4D',
        },
        peacock: {
          DEFAULT: '#179A98',
          deep: '#0C6361',
          light: '#43C8BE',
        },
        paper: {
          DEFAULT: '#F6EBD8',
          dim: '#D9C7AC',
          deep: '#B9A184',
        },
      },
      fontFamily: {
        display: ['"Rozha One"', 'Georgia', 'serif'],
        condensed: ['Khand', '"Arial Narrow"', 'sans-serif'],
        body: ['Mukta', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        print: '6px 6px 0 rgba(18, 7, 5, 0.9)',
        'print-sm': '3px 3px 0 rgba(18, 7, 5, 0.9)',
        'print-lg': '10px 10px 0 rgba(18, 7, 5, 0.92)',
        glow: '0 0 60px rgba(247, 168, 27, 0.35)',
      },
      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'stamp-in': {
          '0%': { opacity: '0', transform: 'scale(1.6) rotate(-8deg)' },
          '60%': { opacity: '1', transform: 'scale(0.94) rotate(1.5deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        'ray-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'ticker': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'nudge': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.92)', opacity: '0.85' },
          '100%': { transform: 'scale(1.25)', opacity: '0' },
        },
      },
      animation: {
        'rise-in': 'rise-in 0.55s cubic-bezier(0.2, 0.9, 0.3, 1) both',
        'stamp-in': 'stamp-in 0.5s cubic-bezier(0.2, 1.1, 0.4, 1) both',
        'ray-spin': 'ray-spin 24s linear infinite',
        'ticker': 'ticker 26s linear infinite',
        'nudge': 'nudge 0.4s ease-in-out',
        'pulse-ring': 'pulse-ring 1.6s ease-out infinite',
      },
    },
  },
  plugins: [],
}
