import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          50: "#F4F6F9",
          100: "#E4E8EF",
          200: "#C3CBDA",
          300: "#94A1B8",
          400: "#5B6472",
          500: "#3C4555",
          600: "#262E3D",
          700: "#171F2C",
          800: "#101723",
          900: "#0B1220",
          950: "#070B13",
        },
        paper: {
          DEFAULT: "#FAFAF7",
          dim: "#F2F2EE",
        },
        signal: {
          DEFAULT: "#0FB8A3",
          50: "#E7FBF8",
          100: "#C7F5EE",
          200: "#92EBDE",
          300: "#54DBC8",
          400: "#22C7AF",
          500: "#0FB8A3",
          600: "#0C9684",
          700: "#0B776A",
          800: "#0C5E55",
          900: "#0D4D46",
        },
        amber: {
          DEFAULT: "#F5A623",
          50: "#FFF8EB",
          100: "#FEEDC7",
          200: "#FDD98A",
          300: "#FBC04D",
          400: "#F8B12E",
          500: "#F5A623",
          600: "#D6841A",
          700: "#B16317",
          800: "#8F4D19",
          900: "#763F19",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      maxWidth: {
        "8xl": "90rem",
      },
      boxShadow: {
        soft: "0 2px 24px -8px rgba(11,18,32,0.12)",
        lift: "0 16px 40px -12px rgba(11,18,32,0.22)",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgba(11,18,32,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,18,32,0.05) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgba(250,250,247,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,250,247,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [typography],
};

export default config;
