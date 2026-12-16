/** @type {import('tailwindcss').Config} */

const colors = require("tailwindcss/colors");

// Keep these hex values in sync with THEME in utils/Constants.ts (used for navigation header + spinners)
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.tsx"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        transparent: "transparent",
        brand: colors.stone,
        background: {
          dark: colors.stone[900],
          light: colors.stone[50],
        },
        surface: {
          dark: colors.stone[800],
          light: colors.white,
        },
        line: {
          dark: colors.stone[700],
          light: colors.stone[200],
        },
        typography: {
          dark: colors.stone[100],
          light: colors.stone[900],
        },
        muted: {
          dark: colors.stone[400],
          light: colors.stone[500],
        },
        accent: {
          dark: colors.orange[300],
          light: colors.orange[800],
        },
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms ease-out both",
      },
    },
  },
  plugins: [],
};
