/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'lavender': '#C9B8D9',
        'lavender-light': '#F5F0FA',
        'gold': '#C5A028',
        'gold-light': '#D4AF37',
        'purple-dark': '#5D4E6D',
        'purple-mid': '#6B5B7A',
      }
    },
  },
  plugins: [],
}
