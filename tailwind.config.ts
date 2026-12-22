import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#6e1423",
          deep: "#2c0a14",
          rich: "#8c1c2b",
          ink: "#3a0a14",
        },
        rose: {
          dusty: "#b76e79",
          soft: "#c98a93",
          blush: "#f4c9d3",
          pale: "#f9dde3",
        },
        ivory: {
          DEFAULT: "#f7efe2",
          warm: "#fbf5ea",
          deep: "#efe3cf",
        },
        champagne: {
          DEFAULT: "#d8b46a",
          light: "#e8cf9a",
          gold: "#c9a24b",
        },
        ink: {
          DEFAULT: "#3b2a22",
          soft: "#5b463c",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        script: ["var(--font-script)", "Dancing Script", "Segoe Script", "cursive"],
        signature: ["var(--font-signature)", "Great Vibes", "Brush Script MT", "cursive"],
      },
      keyframes: {
        floatUp: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0" },
          "10%": { opacity: "0.9" },
          "90%": { opacity: "0.9" },
          "100%": { transform: "translateY(-120px) scale(1.1)", opacity: "0" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.15)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        drift: {
          "0%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(12px,-12px)" },
          "100%": { transform: "translate(0,0)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floatUp: "floatUp 6s ease-in-out infinite",
        glowPulse: "glowPulse 7s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        drift: "drift 9s ease-in-out infinite",
        fadeInUp: "fadeInUp 1s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
