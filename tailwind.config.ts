import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          50:  "#f0f4ff",
          100: "#dce6fb",
          200: "#b9cdf7",
          300: "#8aaef0",
          400: "#5a87e6",
          500: "#3563d6",
          600: "#254bbb",
          700: "#1e3a96",
          800: "#152878",
          900: "#0e1b56",
          950: "#080e30",
        },
        gold: {
          50:  "#fdfbf0",
          100: "#faf4d3",
          200: "#f5e8a3",
          300: "#edd86a",
          400: "#e3c53a",
          500: "#d4af37",
          600: "#b8941e",
          700: "#96741a",
          800: "#7a5d1c",
          900: "#664d1c",
        },
        champagne: "#f4e4a6",
      },
      fontFamily: {
        sans: ["var(--font-sarabun)", "Sarabun", "sans-serif"],
        display: ["var(--font-sarabun)", "Sarabun", "sans-serif"],
      },
      backgroundImage: {
        "gold-shimmer":
          "linear-gradient(105deg, transparent 40%, rgba(212,175,55,0.3) 50%, transparent 60%)",
        "navy-gradient":
          "linear-gradient(135deg, #080e30 0%, #0e1b56 50%, #152878 100%)",
        "card-gradient":
          "linear-gradient(145deg, rgba(21,40,120,0.6) 0%, rgba(8,14,48,0.8) 100%)",
      },
      boxShadow: {
        "gold-glow": "0 0 20px rgba(212,175,55,0.25), 0 4px 24px rgba(0,0,0,0.4)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(212,175,55,0.15)",
        "gold-border": "inset 0 0 0 1px rgba(212,175,55,0.3)",
      },
      animation: {
        shimmer: "shimmer 2s infinite linear",
        "fade-up": "fadeUp 0.5s ease forwards",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 8px rgba(212,175,55,0.2)" },
          "50%": { boxShadow: "0 0 20px rgba(212,175,55,0.5)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
