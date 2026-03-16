/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#132238',
        mist: '#eef3fb',
        brand: '#0f766e',
      },
      boxShadow: {
        panel: '0 20px 45px rgba(19, 34, 56, 0.12)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
