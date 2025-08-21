/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1', // indigo-500
        accent: '#f59e42', // orange-400
        bg: '#f3f4f6', // gray-100
        card: '#fff',
        header: '#312e81', // indigo-900
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-to-br': 'linear-gradient(to bottom right, #6366f1, #f59e42)',
      },
    },
  },
  plugins: [],
};
