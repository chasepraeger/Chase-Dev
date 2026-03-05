/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ftp-navy': '#0A1628',
        'ftp-blue': '#1B3A6B',
        'ftp-accent': '#2563EB',
        'ftp-gold': '#C9A84C',
        'ftp-light': '#F0F4FA',
        'ftp-border': '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
