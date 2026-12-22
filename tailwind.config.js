/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFFFF',
          100: '#F8FBFF',
          200: '#EEF5FB',
          300: '#DCEAF5',
          400: '#C4DAEA',
        },
        terracotta: {
          50: '#F1F8FD',
          100: '#DCEEFF',
          200: '#B9D9F4',
          300: '#83B7D9',
          400: '#4E8DB8',
          500: '#256D9F',
          600: '#1B4F78',
        },
        sage: {
          50: '#F4F9FC',
          100: '#E6F1F8',
          200: '#CDE3F0',
          300: '#A7C9DE',
          400: '#7EADCA',
          500: '#4F86AA',
          600: '#2E607F',
        },
        ink: {
          DEFAULT: '#17324D',
          soft: '#536B7D',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.8) translateY(20px)' },
          '60%': { transform: 'scale(1.03) translateY(-2px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'jar-wiggle': {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-3deg)' },
          '75%': { transform: 'rotate(3deg)' },
        },
        'soft-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'fade-up': 'fade-up 0.5s ease-out both',
        'jar-wiggle': 'jar-wiggle 0.4s ease-in-out',
        'soft-float': 'soft-float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
