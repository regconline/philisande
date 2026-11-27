import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        navy: { DEFAULT: "#0F3F80", 50: "#EEF4FB", 100: "#D9E6F5", 700: "#0F3F80", 800: "#0B3168", 900: "#08234B", 950: "#061A38" },
        medical: { DEFAULT: "#3882CB", 50: "#EFF6FD", 100: "#DCEBFA", 200: "#B9D6F3", 300: "#8CBBEA", 400: "#5C9DDD", 500: "#3882CB", 600: "#2A6AAE", 700: "#22568E" },
        teal: { DEFAULT: "#1A9E9A", 50: "#ECFAF9", 100: "#D2F2F0", 400: "#2DBDB7", 500: "#1A9E9A", 600: "#14807C" },
        ink: { DEFAULT: "#0E1B2C", soft: "#43536A", muted: "#6B7A90" },
      },
      fontFamily: {
        sans: ['"Figtree Variable"', "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,63,128,0.04), 0 8px 24px -8px rgba(15,63,128,0.12)",
        lift: "0 2px 4px rgba(15,63,128,0.06), 0 18px 40px -12px rgba(15,63,128,0.22)",
      },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [typography],
} satisfies Config;
