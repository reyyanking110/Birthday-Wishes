import type { Config } from "tailwindcss";

/**
 * Palette tokens resolve through CSS custom properties (`--c-*`, "R G B"
 * triplets defined per theme in lib/themes.ts), so Tailwind opacity
 * modifiers (bg-burgundy/30, text-rose-blush/80, …) keep working while the
 * whole experience re-skins per theme.
 */
const v = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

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
          DEFAULT: v("--c-burgundy"),
          deep: v("--c-burgundy-deep"),
          rich: v("--c-burgundy-rich"),
          ink: v("--c-burgundy-ink"),
        },
        rose: {
          dusty: v("--c-rose-dusty"),
          soft: v("--c-rose-soft"),
          blush: v("--c-rose-blush"),
          pale: v("--c-rose-pale"),
        },
        ivory: {
          DEFAULT: v("--c-ivory"),
          warm: v("--c-ivory-warm"),
          deep: v("--c-ivory-deep"),
        },
        champagne: {
          DEFAULT: v("--c-champagne"),
          light: v("--c-champagne-light"),
          gold: v("--c-champagne-gold"),
        },
        ink: {
          DEFAULT: v("--c-ink"),
          soft: v("--c-ink-soft"),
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
