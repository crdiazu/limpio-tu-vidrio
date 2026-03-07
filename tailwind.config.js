/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: '#0B4F6C', // Yale Blue
            light: '#01BAEF',   // Bright Sky
          },
          orange: {
            DEFAULT: '#FF6B35', // Atomic Tangerine
          },
          dark: '#000000',
          light: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

