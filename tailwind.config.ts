import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "rgb(var(--color-cream-rgb, 251 247 239) / <alpha-value>)",
        ivory: "rgb(var(--color-ivory-rgb, 255 253 249) / <alpha-value>)",
        champagne: "rgb(var(--color-champagne-rgb, 242 229 205) / <alpha-value>)",
        gold: {
          DEFAULT: "rgb(var(--color-gold-rgb, 184 145 70) / <alpha-value>)",
          light: "rgb(var(--color-gold-light-rgb, 216 189 128) / <alpha-value>)",
          dark: "rgb(var(--color-gold-dark-rgb, 143 109 44) / <alpha-value>)",
        },
        ink: "rgb(var(--color-ink-rgb, 61 49 36) / <alpha-value>)",
        "muted-ink": "rgb(var(--color-muted-ink-rgb, 118 101 82) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -18px rgba(102, 76, 33, 0.16)",
        card: "0 10px 35px -12px rgba(102, 76, 33, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
