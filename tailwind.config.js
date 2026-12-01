/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          black: '#0A0A0A',
          dark: '#121212',
          gray: '#F5F5F7',
          accent: '#111111',
        }
      }
    },
  },
  plugins: [],
}
