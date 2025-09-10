/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': 'rgb(136, 173, 53)',
        'primary-green-dark': 'rgb(120, 160, 45)',
        'secondary-green': 'rgb(150, 190, 60)',
        'accent-green': 'rgb(200, 230, 120)',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

