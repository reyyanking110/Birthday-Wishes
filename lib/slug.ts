/**
 * Recipient-name → URL slug.
 *
 * Shareable surprise links look like `/b/ayesha`: the slug is derived from
 * the birthday person's name, never from the configuration itself, so no
 * encoded JSON or long opaque strings ever appear in a generated URL.
 * The configuration is stored server-side keyed by this slug (see
 * `lib/surprisesServer.ts`).
 *
 * Rules: lowercase ASCII letters/digits joined by single hyphens, accents
 * and common special letters folded (`José → jose`, `Æthel → aethel`),
 * apostrophes dropped (`O'Neil → oneil`), every other run of characters
 * collapsed to one hyphen, edges trimmed, length capped at a word boundary.
 * Names with no Latin letters at all (e.g. purely Arabic/Chinese script)
 * fall back to the friendly base slug `"birthday"` — the storage layer
 * appends a short numeric suffix when that base is already taken.
 */

const MAX_SLUG_LENGTH = 32;

/** Letters NFKD does not decompose into ASCII — folded by hand. */
const SPECIAL_LETTERS: Record<string, string> = {
  "æ": "ae", "Æ": "ae",
  "œ": "oe", "Œ": "oe",
  "ß": "ss", "ẞ": "ss",
  "ø": "o", "Ø": "o",
  "đ": "d", "Đ": "d",
  "ð": "d", "Ð": "d",
  "þ": "th", "Þ": "th",
  "ł": "l", "Ł": "l",
  "ı": "i",
  "ŋ": "n", "Ŋ": "n",
  "ħ": "h", "Ħ": "h",
  "ŧ": "t", "Ŧ": "t",
  "ƒ": "f",
};

const SPECIAL_RE = /[æÆœŒßẞøØđĐðÐþÞłŁıŋŊħĦŧŦƒ]/g;

/** Convert a recipient name into a clean, short URL slug. */
export function slugifyName(name: string): string {
  let s = (name ?? "").normalize("NFKD");
  s = s.replace(SPECIAL_RE, (ch) => SPECIAL_LETTERS[ch] ?? ch);
  // strip combining diacritical marks left behind by NFKD (é → e)
  s = s.replace(/[\u0300-\u036f]/g, "");
  s = s.toLowerCase();
  // apostrophes join rather than separate: O'Neil → oneil, don't → dont
  s = s.replace(/['’‘`´]/g, "");
  // everything that is not a-z0-9 becomes a separator
  s = s.replace(/[^a-z0-9]+/g, "-");
  s = s.replace(/^-+/, "").replace(/-+$/, "").replace(/-{2,}/g, "-");

  if (!s) return "birthday";

  if (s.length > MAX_SLUG_LENGTH) {
    const cut = s.slice(0, MAX_SLUG_LENGTH);
    const lastHyphen = cut.lastIndexOf("-");
    // prefer ending at a word boundary when it keeps most of the slug
    s = (lastHyphen > 8 ? cut.slice(0, lastHyphen) : cut).replace(/-+$/, "");
  }
  return s || "birthday";
}

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** True when a string is a well-formed slug (matches the DB constraint). */
export function isValidSlug(slug: unknown): slug is string {
  return (
    typeof slug === "string" &&
    slug.length >= 1 &&
    slug.length <= 48 &&
    SLUG_RE.test(slug)
  );
}

/**
 * Ordered slug candidates for a base slug, shortest first: the clean base,
 * then short numeric suffixes (`ayesha-2`, `ayesha-3`, …). Used when a
 * name is already taken by an earlier surprise.
 */
export function slugCandidates(base: string, maxNumbered = 12): string[] {
  const list = [base];
  for (let n = 2; n <= maxNumbered; n++) list.push(`${base}-${n}`);
  return list;
}

/** A short random alnum suffix, used as a last resort after numbering. */
export function randomSlugSuffix(length = 4): string {
  const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = new Uint8Array(length);
  const cryptoObj = (globalThis as { crypto?: Crypto }).crypto;
  if (cryptoObj?.getRandomValues) {
    cryptoObj.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}
