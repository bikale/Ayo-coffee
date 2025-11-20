/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#1A4D2E',
        'rich-gold': '#D4AF37',
        'earth-brown': '#4E342E', // Added an earthy brown
        'cream': '#F5F5DC', // Added a cream color
        'off-white': '#FAF9F6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
