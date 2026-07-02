/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        wine: { DEFAULT: "#5E2744", dark: "#48182F", deep: "#371022" },
        orchid: {
          DEFAULT: "#A87EA5",
          light: "#BC99BA",
          pale: "#D5C2D4",
          mist: "#DDD6DE",
        },
        teal: { DEFAULT: "#7DB3A6", deep: "#518A86" },
        ink: "#241019",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(55,16,34,0.18)",
        lift: "0 24px 60px -24px rgba(55,16,34,0.35)",
      },
    },
  },
  plugins: [],
};
