import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B5ED7",
          50: "#EAF2FD",
          100: "#D0E2FA",
          400: "#3E82E3",
          600: "#0B5ED7",
          700: "#094BAD",
          900: "#062E6B",
        },
        secondary: {
          DEFAULT: "#009688",
          50: "#E0F5F3",
          400: "#2CB3A5",
          600: "#009688",
          700: "#00776C",
        },
        accent: {
          DEFAULT: "#F4B400",
          50: "#FEF6DD",
          400: "#F7C333",
          600: "#F4B400",
          700: "#C79000",
        },
        sand: "#FBF8F3",
        ink: "#0F1720",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(15, 23, 32, 0.10)",
        card: "0 4px 24px -4px rgba(15,23,32,0.12)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(180deg, rgba(15,23,32,0.10) 0%, rgba(15,23,32,0.55) 100%)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
