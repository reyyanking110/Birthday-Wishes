import { isThemeId, type ThemeId } from "./themes";

/**
 * The universal birthday-surprise configuration.
 *
 * One config drives the whole film: the intro headline/name, the hand-written
 * letter, the signature, the closing line and the visual theme. It can come
 * from the `/create` studio (saved as a local draft), from a stored slug
 * link (`/b/<name>`), from a legacy URL hash (`/s#c=…`), from an imported
 * JSON file, or from these defaults.
 */

export interface BirthdayConfig {
  v: 1;
  /** Birthday person's name, shown on the intro and finale. */
  name: string;
  /** Big greeting headline on the intro screen. */
  headline: string;
  /** The full letter body that is hand-written, character by character. */
  message: string;
  /** Farewell line before the name in the finale (e.g. "Keep Blooming,"). */
  closing: string;
  /** Handwritten signature revealed once the letter is complete. */
  signature: string;
  /** Small caption under the signature (optional). */
  signatureCaption: string;
  /** Visual theme id. */
  theme: ThemeId;
}

export const LIMITS = {
  name: 40,
  headline: 48,
  message: 4000,
  closing: 48,
  signature: 60,
  signatureCaption: 80,
} as const;

/** Generic, ready-to-personalize demo experience (Romantic Burgundy). */
export const DEFAULT_CONFIG: BirthdayConfig = {
  v: 1,
  name: "My Love",
  headline: "Happy Birthday",
  message: `To my dearest love,

On your special day, I just want you to know how incredibly special you are to me.

Your smile makes ordinary moments beautiful, and your presence brings happiness into my life.

I hope this new year brings you endless happiness, beautiful memories and everything your heart wishes for.

Never stop smiling, never stop dreaming, and always remember how precious you are.

Happy Birthday. You deserve all the love and happiness in the world.

With all my love.`,
  closing: "Keep Blooming,",
  signature: "Someone who loves you",
  signatureCaption: "forever & always",
  theme: "romantic",
};

/** localStorage draft written by the /create studio. */
export const DRAFT_STORAGE_KEY = "birthday-wishes-draft-v1";
/** Pre-upgrade editor key (migrated transparently on first load). */
export const LEGACY_STORAGE_KEY = "hoor-birthday-letter-v1";

function strField(
  input: Record<string, unknown>,
  key: keyof BirthdayConfig,
  max: number,
  fallback: string
): string {
  const raw = input[key];
  if (typeof raw !== "string") return fallback;
  const stripped = raw.replace(/\u0000/g, "").slice(0, max);
  return stripped.trim().length > 0 ? stripped : fallback;
}

/**
 * Coerce arbitrary parsed data (URL hash, JSON import, stored draft) into a
 * safe BirthdayConfig. Unknown/missing fields fall back to `base`; lengths
 * are capped; the theme must be a known id. Rendering uses React text nodes
 * only, so values are inherently escaped — no HTML injection surface.
 */
export function sanitizeConfig(
  input: unknown,
  base: BirthdayConfig = DEFAULT_CONFIG
): BirthdayConfig {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ...base };
  }
  const o = input as Record<string, unknown>;
  return {
    v: 1,
    name: strField(o, "name", LIMITS.name, base.name),
    headline: strField(o, "headline", LIMITS.headline, base.headline),
    message: strField(o, "message", LIMITS.message, base.message),
    closing: strField(o, "closing", LIMITS.closing, base.closing),
    signature: strField(o, "signature", LIMITS.signature, base.signature),
    signatureCaption: strField(
      o,
      "signatureCaption",
      LIMITS.signatureCaption,
      base.signatureCaption
    ),
    theme: isThemeId(o.theme) ? o.theme : base.theme,
  };
}
