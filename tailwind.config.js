/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0f17",
        inkDeep: "#06090f",
        steel: "#6d7a90",
        ice: "#a9c6ff",
        blaze: "#e8f2ff"
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 45px rgba(120, 165, 255, 0.15)",
        card: "0 12px 40px rgba(4, 8, 16, 0.6)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both"
      }
    }
  },
  plugins: []
};
