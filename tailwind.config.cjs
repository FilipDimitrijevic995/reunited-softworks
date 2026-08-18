/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0A0E1A",
        secondary: "#8A93A6",
        tertiary: "#131826",
        "black-100": "#0F1420",
        "black-200": "#0B0F19",
        "white-100": "#F5F6F8",
        accent: "#14B8A6",
        "accent-soft": "#CFFAF4",
      },
      fontFamily: {
        heading: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0px 35px 120px -15px rgba(10, 14, 26, 0.6)",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
