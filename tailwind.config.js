/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
     screens: {
      sm: "340px",
      md: "540px",
      lg: "768px",
      xl: "1180px",
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "12px",
        md: "32px",
      },
    },
    extend: {
      fontFamily: {
        jost: ["Montserrat", "sans-serif"],
        Lobster: ["Lobster", "cursive"],
      },
      
    },
  },
  plugins: [],
};
