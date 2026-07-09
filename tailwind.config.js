/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        flare: "#E63946",
        "flare-deep": "#B8222D",
        cloud: "#F5F5F5",
        ink: "#111111",
        meta: "#6b7280",
      },
    },
  },
  plugins: [],
}
