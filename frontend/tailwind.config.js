/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f1ff',
          100: '#b3d7ff',
          200: '#80bdff',
          300: '#4da3ff',
          400: '#1a89ff',
          500: '#0070f3',
          600: '#005cbf',
          700: '#00478c',
          800: '#003359',
          900: '#001f26',
        },
        secondary: {
          50: '#e6f7f0',
          100: '#b3e7d1',
          200: '#80d7b2',
          300: '#4dc793',
          400: '#1ab774',
          500: '#00a55e',
          600: '#00844b',
          700: '#006338',
          800: '#004225',
          900: '#002112',
        },
      },
    },
  },
  plugins: [],
}
