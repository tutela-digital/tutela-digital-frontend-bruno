/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/primereact/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7f2ef',
          100: '#e9dbd3',
          200: '#d3b7a7',
          300: '#bd937b',
          400: '#a76f4f',
          500: '#825b3b', // Cor principal
          600: '#6b482f',
          700: '#553523',
          800: '#3e2217',
          900: '#28110b',
        },
        white: '#f8fafc',
        black: '#020618',
      },
    },
  },
  plugins: [],
};
