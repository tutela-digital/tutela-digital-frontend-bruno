/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      gridTemplateRows: {
        layout: "64px 1fr",
      },
      gridTemplateColumns: {
        layout: "72px 1fr",
      },
      colors: {
        primary: "#825B3B",
      },
    },
  },
  plugins: [],
};
