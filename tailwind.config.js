/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080B10',
        panel: '#111722',
        gold: {
          200: '#E8D4A8',
          300: '#DCBF85',
          400: '#D2B06C',
          500: '#C9A45C',
          600: '#A98740',
          700: '#8A6C30',
        },
        mist: '#F5F5F5',
        muted: '#A5AAB4',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
