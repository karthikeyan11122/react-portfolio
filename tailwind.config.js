/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070d",
          900: "#0b1020",
          800: "#12182b",
          700: "#1b243d",
        },
        accent: {
          DEFAULT: "#2dd4bf",
          soft: "#5eead4",
          deep: "#0f766e",
        },
        gold: {
          DEFAULT: "#f5c16c",
        },
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["Outfit", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(45, 212, 191, 0.18)",
        card: "0 18px 50px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        mesh: "radial-gradient(ellipse 70% 50% at 15% 0%, rgba(45,212,191,0.18), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 10%, rgba(245,193,108,0.12), transparent 50%), radial-gradient(ellipse 60% 50% at 50% 100%, rgba(56,189,248,0.1), transparent 55%)",
      },
    },
  },
  plugins: [],
}
