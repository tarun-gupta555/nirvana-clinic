/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF6EF',
        sand: '#F3E9D8',
        clay: {
          DEFAULT: '#B98554',
          light: '#D4A876',
          dark: '#8C6239',
        },
        espresso: {
          DEFAULT: '#2E2118',
          light: '#5C4433',
        },
        gold: '#C9A227',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(46, 33, 24, 0.18)',
        glow: '0 0 60px -10px rgba(185, 133, 84, 0.45)',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.55' },
          '50%': { transform: 'scale(1.12)', opacity: '0.85' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        breathe: 'breathe 5s ease-in-out infinite',
        floatY: 'floatY 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
