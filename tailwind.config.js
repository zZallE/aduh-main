/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    borderRadius: {
      none: "0",
      xs: "var(--radius-xs)",
      sm: "var(--radius-sm)",
      DEFAULT: "var(--radius-md)",
      md: "var(--radius-md)",
      lg: "var(--radius-lg)",
      xl: "var(--radius-xl)",
      "2xl": "var(--radius-2xl)",
      "3xl": "var(--radius-3xl)",
      full: "9999px",
    },
    extend: {
      colors: {
        oat: "#FAF8F5",
        ivory: "#FFFFFF",
        navy: "#163042",
        forest: "#244C3A",
        terracotta: "#B85C38",
        powder: "#E7E5E4",
        ink: "#57534E",
        gold: "#B85C38",
        mist: "#F5F5F4",
        sky: "#FEF3C7",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28, 25, 23, 0.08)",
        ios: "0 4px 14px rgba(28, 25, 23, 0.08), 0 1px 3px rgba(28, 25, 23, 0.04)",
      },
      animation: {
        fadeIn: "fadeIn 400ms ease-out both",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
