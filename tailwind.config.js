/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: { DEFAULT: '#4A6741', light: '#6B8F62', dark: '#2E4028' },
        sand: { DEFAULT: '#D4B896', light: '#E8D5BA', dark: '#B8976C' },
        gold: { DEFAULT: '#C9A84C', light: '#DEC06E', dark: '#A07F2A' },
        cream: '#F9F6F1',
        charcoal: '#2C2C2C',
        warmgray: '#6B6B6B',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
