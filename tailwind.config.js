/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        sage: {
          50: '#f3f7f1',
          100: '#e4ede0',
          200: '#c9dcc3',
          300: '#a2c298',
          400: '#75a369',
          500: '#5c7a4e',
          600: '#4a6340',
          700: '#3d5234',
          800: '#33422c',
          900: '#2b3826',
        },
        cream: {
          50: '#fdfcf8',
          100: '#faf8f3',
          200: '#f5f0e8',
          300: '#ede4d3',
          400: '#dfd0b8',
          500: '#c9b491',
          600: '#b09470',
          700: '#8b6f47',
          800: '#6e5238',
          900: '#4a3625',
        },
        earth: {
          50: '#faf6f3',
          100: '#f3ebe3',
          200: '#e6d4c4',
          300: '#d4b49a',
          400: '#be8f6f',
          500: '#a87355',
          600: '#8b5e42',
          700: '#724d38',
          800: '#5e3f2f',
          900: '#4e3428',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'slide-in': 'slideIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
