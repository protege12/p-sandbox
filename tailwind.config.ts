import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: "#FF6723",
          50: "#FFF1EA",
          100: "#FFE0CF",
          200: "#FFC1A0",
          300: "#FF9D6B",
          400: "#FF7E42",
          500: "#FF6723",
          600: "#E8500F",
          700: "#B83D0A",
          800: "#8A2E08",
          900: "#5C1F05",
        },
        cream: {
          DEFAULT: "#F2EDE4",
          dark: "#E8E0D2",
          deep: "#DDD2BF",
        },
        ink: {
          DEFAULT: "#141412",
          soft: "#3A3A36",
          muted: "#6B6B63",
          faint: "#9A988E",
        },
      },
      fontFamily: {
        sans: [
          '"Open Sauce One"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.97)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out both",
        "scale-in": "scale-in 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
