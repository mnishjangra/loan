/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effbff',
          100: '#d7f3ff',
          200: '#b7eaff',
          300: '#86dcff',
          400: '#4ec5ff',
          500: '#24a8f2',
          600: '#1386cf',
          700: '#136ba8',
          800: '#165a89',
          900: '#184b71',
        },
        accent: {
          500: '#16a34a',
          600: '#15803d',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0, 77, 122, 0.12)',
        glass: '0 10px 40px rgba(2, 132, 199, 0.2)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(120deg, #0f766e 0%, #0369a1 50%, #1d4ed8 100%)',
      },
    },
  },
  plugins: [],
}

