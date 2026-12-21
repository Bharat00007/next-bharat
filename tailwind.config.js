/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { nexzy: { black: '#050505', purple: '#8B2CF5', violet: '#C026F7', blue: '#5B8CFF' } }, fontFamily: { heading: ['Space Grotesk', 'sans-serif'], body: ['Inter', 'sans-serif'] } } },
  plugins: [],
}
