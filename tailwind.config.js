/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dce8ff",
          200: "#b8d1ff",
          300: "#87b0ff",
          400: "#5488ff",
          500: "#2d63f6",
          600: "#1c46d6",
          700: "#1836ab",
          800: "#152d85",
          900: "#0f1f5c",
        },
      },
      fontFamily: {
        sans: ["Sarabun", "Noto Sans Thai", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
