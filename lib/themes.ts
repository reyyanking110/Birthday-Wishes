import type { CSSProperties } from "react";

/**
 * Visual themes for the birthday experience.
 *
 * Every color in the app resolves through CSS custom properties
 * (`--c-*`, stored as "R G B" triplets so Tailwind opacity modifiers work).
 * A theme is just a coordinated set of those variables plus a petal palette,
 * applied on the page root — the whole film re-skins instantly.
 */

export type ThemeId = "romantic" | "champagne" | "midnight" | "pastel" | "ivory";

export interface ThemeVars {
  burgundy: string;
  burgundyDeep: string;
  burgundyRich: string;
  burgundyInk: string;
  roseDusty: string;
  roseSoft: string;
  roseBlush: string;
  rosePale: string;
  ivory: string;
  ivoryWarm: string;
  ivoryDeep: string;
  champagne: string;
  champagneLight: string;
  champagneGold: string;
  ink: string;
  inkSoft: string;
}

export interface ThemeDef {
  id: ThemeId;
  label: string;
  tagline: string;
  vars: ThemeVars;
  petalColors: string[];
  /** [deep, blush, gold] hexes used for picker swatches. */
  swatch: [string, string, string];
}

const ROMANTIC: ThemeVars = {
  burgundy: "110 20 35",
  burgundyDeep: "44 10 20",
  burgundyRich: "140 28 43",
  burgundyInk: "58 10 20",
  roseDusty: "183 110 121",
  roseSoft: "201 138 147",
  roseBlush: "244 201 211",
  rosePale: "249 221 227",
  ivory: "247 239 226",
  ivoryWarm: "251 245 234",
  ivoryDeep: "239 227 207",
  champagne: "216 180 106",
  champagneLight: "232 207 154",
  champagneGold: "201 162 75",
  ink: "59 42 34",
  inkSoft: "91 70 60",
};

export const THEMES: Record<ThemeId, ThemeDef> = {
  romantic: {
    id: "romantic",
    label: "Romantic Burgundy",
    tagline: "Deep wine, dusty rose & champagne gold — the original film.",
    vars: ROMANTIC,
    petalColors: ["#9c2a3b", "#b76e79", "#e6a7b4", "#e8cf9a", "#cf8a93"],
    swatch: ["#2c0a14", "#f4c9d3", "#d8b46a"],
  },
  champagne: {
    label: "Champagne Elegance",
    tagline: "Warm bronze & gilded cream, for a golden-hour glow.",
    vars: {
      burgundy: "122 74 33",
      burgundyDeep: "36 20 7",
      burgundyRich: "150 104 44",
      burgundyInk: "46 28 8",
      roseDusty: "196 154 106",
      roseSoft: "211 174 132",
      roseBlush: "238 221 195",
      rosePale: "247 236 217",
      ivory: "247 239 226",
      ivoryWarm: "251 245 234",
      ivoryDeep: "239 227 207",
      champagne: "230 200 126",
      champagneLight: "244 227 178",
      champagneGold: "201 162 75",
      ink: "61 44 28",
      inkSoft: "99 78 56",
    },
    petalColors: ["#d9b26a", "#e8cf9a", "#c49a6a", "#f0e2c4", "#b98d4f"],
    swatch: ["#241407", "#eeddc3", "#e6c87e"],
    id: "champagne",
  },
  midnight: {
    id: "midnight",
    label: "Midnight Celebration",
    tagline: "Indigo night, lavender light & a dusting of gold stars.",
    vars: {
      burgundy: "30 42 82",
      burgundyDeep: "7 11 28",
      burgundyRich: "44 62 110",
      burgundyInk: "10 16 36",
      roseDusty: "126 143 196",
      roseSoft: "154 168 212",
      roseBlush: "195 205 238",
      rosePale: "221 228 247",
      ivory: "238 240 250",
      ivoryWarm: "246 247 252",
      ivoryDeep: "221 225 240",
      champagne: "216 180 106",
      champagneLight: "232 207 154",
      champagneGold: "201 162 75",
      ink: "35 35 58",
      inkSoft: "70 72 99",
    },
    petalColors: ["#8fa3d9", "#b9c6ea", "#d8b46a", "#a5b4dd", "#7e8fc4"],
    swatch: ["#070b1c", "#c3cdee", "#d8b46a"],
  },
  pastel: {
    id: "pastel",
    label: "Soft Pastel",
    tagline: "Mauve dusk & powder rose — tender, airy, dreamy.",
    vars: {
      burgundy: "140 74 99",
      burgundyDeep: "58 22 38",
      burgundyRich: "168 93 120",
      burgundyInk: "74 31 51",
      roseDusty: "215 159 178",
      roseSoft: "227 183 198",
      roseBlush: "246 217 226",
      rosePale: "252 236 241",
      ivory: "255 247 243",
      ivoryWarm: "255 250 246",
      ivoryDeep: "247 232 224",
      champagne: "227 192 120",
      champagneLight: "238 217 168",
      champagneGold: "202 162 90",
      ink: "74 47 61",
      inkSoft: "110 79 90",
    },
    petalColors: ["#e3a7bc", "#f2c9d8", "#d79fb2", "#eed9a8", "#e8b4c8"],
    swatch: ["#3a1626", "#f6d9e2", "#e3c078"],
  },
  ivory: {
    id: "ivory",
    label: "Minimal Ivory",
    tagline: "Warm charcoal & taupe minimalism — quiet, literary, refined.",
    vars: {
      burgundy: "74 63 53",
      burgundyDeep: "23 19 16",
      burgundyRich: "107 90 72",
      burgundyInk: "36 28 22",
      roseDusty: "160 139 116",
      roseSoft: "183 165 142",
      roseBlush: "217 203 182",
      rosePale: "236 226 210",
      ivory: "245 239 228",
      ivoryWarm: "250 245 236",
      ivoryDeep: "233 223 205",
      champagne: "203 178 127",
      champagneLight: "226 208 164",
      champagneGold: "179 155 95",
      ink: "56 48 42",
      inkSoft: "96 84 72",
    },
    petalColors: ["#cbb27f", "#d9cbb6", "#a08b74", "#e2d0a4", "#b7a58e"],
    swatch: ["#171310", "#d9cbb6", "#cbb27f"],
  },
};

export const THEME_LIST: ThemeDef[] = [
  THEMES.romantic,
  THEMES.champagne,
  THEMES.midnight,
  THEMES.pastel,
  THEMES.ivory,
];

export const THEME_IDS = THEME_LIST.map((t) => t.id);

export function isThemeId(v: unknown): v is ThemeId {
  return typeof v === "string" && (THEME_IDS as string[]).includes(v);
}

export function getTheme(id: ThemeId | undefined | null): ThemeDef {
  return (id && THEMES[id]) || THEMES.romantic;
}

/** Inline style that publishes a theme's variables on an element subtree. */
export function themeStyle(theme: ThemeDef): CSSProperties {
  const v = theme.vars;
  return {
    ["--c-burgundy" as string]: v.burgundy,
    ["--c-burgundy-deep" as string]: v.burgundyDeep,
    ["--c-burgundy-rich" as string]: v.burgundyRich,
    ["--c-burgundy-ink" as string]: v.burgundyInk,
    ["--c-rose-dusty" as string]: v.roseDusty,
    ["--c-rose-soft" as string]: v.roseSoft,
    ["--c-rose-blush" as string]: v.roseBlush,
    ["--c-rose-pale" as string]: v.rosePale,
    ["--c-ivory" as string]: v.ivory,
    ["--c-ivory-warm" as string]: v.ivoryWarm,
    ["--c-ivory-deep" as string]: v.ivoryDeep,
    ["--c-champagne" as string]: v.champagne,
    ["--c-champagne-light" as string]: v.champagneLight,
    ["--c-champagne-gold" as string]: v.champagneGold,
    ["--c-ink" as string]: v.ink,
    ["--c-ink-soft" as string]: v.inkSoft,
  } as CSSProperties;
}
