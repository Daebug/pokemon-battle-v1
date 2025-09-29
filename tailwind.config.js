/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'pokemon-red': '#FF0000',
          'pokemon-blue': '#3B4CCA',
          'pokemon-yellow': '#FFDE00',
        },
      },
    },
    plugins: [],
  }