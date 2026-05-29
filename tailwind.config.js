/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wsj: {
          bg: '#F7F3EB',
          card: '#FFFDF8',
          text: '#1A1A1A',
          muted: '#5C5C5C',
          border: '#D9D3C7',
          accent: '#1F3A5F',
          positive: '#1D6B4F',
          negative: '#A63D40',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        none: 'none',
      },
    },
  },
  plugins: [],
};
