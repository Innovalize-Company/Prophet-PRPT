/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        prophet: {
          dark: "#0a0a0a",
          purple: "#6d28d9",
          cyan: "#06b6d4",
          glitch: "#ff00ff",
        },
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        code: ["Fira Code", "monospace"],
      },
      animation: {
        glitch: "glitch 1s linear infinite",
      },
      keyframes: {
        glitch: {
          "2%, 64%": { transform: "translate(2px,0) skew(0deg)" },
          "4%, 60%": { transform: "translate(-2px,0) skew(0deg)" },
          "62%": { transform: "translate(0,0) skew(5deg)" },
        },
      },
    },
  },
  plugins: [],
};
