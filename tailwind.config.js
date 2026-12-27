/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      screens: { xs: '380px' },
      colors: {
        violet: {
          400: '#9B7BF0',
          500: '#7C5CE6',
          600: '#6D45DE',
          700: '#5B36C4',
          800: '#4A2BA6',
        },
        magenta: { DEFAULT: '#B44BD6', deep: '#9436B4' },
        surface: { DEFAULT: '#F2EEFC', sink: '#E4DCF7' },
        ink: { DEFAULT: '#2A2545', soft: '#564D7A', faint: '#8F86B8', deep: '#1D1935' },
        grass: { DEFAULT: '#2BC24A', deep: '#1E9638' },
        coral: { DEFAULT: '#FF5B5B', deep: '#D93B3B' },
        tangerine: { DEFAULT: '#FF8A3D', deep: '#DD6B1E' },
        sky: { DEFAULT: '#4A7DFF', deep: '#2F5DD6' },
        sunny: { DEFAULT: '#FFC93C', deep: '#E0A416' },
        bubblegum: { DEFAULT: '#FF4D8D', deep: '#DB2E6D' },
      },
      fontFamily: {
        display: ['Fredoka', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      boxShadow: {
        pop: '0 6px 0 var(--pop)',
        'pop-sm': '0 4px 0 var(--pop)',
        card: '0 10px 30px -8px rgba(42, 37, 69, 0.28)',
        float: '0 18px 40px -12px rgba(42, 37, 69, 0.45)',
        inset: 'inset 0 -3px 0 rgba(0,0,0,0.12)',
      },
      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '70%': { opacity: '1', transform: 'scale(1.06)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'sheet-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'ray-spin': { '0%': { transform: 'rotate(0)' }, '100%': { transform: 'rotate(360deg)' } },
        ticker: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'ring-pulse': {
          '0%': { boxShadow: '0 0 0 0 rgba(255,201,60,0.7)' },
          '100%': { boxShadow: '0 0 0 14px rgba(255,201,60,0)' },
        },
      },
      animation: {
        'rise-in': 'rise-in 0.45s cubic-bezier(0.2,0.9,0.3,1) both',
        'pop-in': 'pop-in 0.4s cubic-bezier(0.2,1.1,0.4,1) both',
        'sheet-up': 'sheet-up 0.32s cubic-bezier(0.2,0.9,0.3,1) both',
        bob: 'bob 2.6s ease-in-out infinite',
        'ray-spin': 'ray-spin 40s linear infinite',
        ticker: 'ticker 26s linear infinite',
        'ring-pulse': 'ring-pulse 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
}
