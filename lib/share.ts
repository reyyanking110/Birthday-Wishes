import {
  sanitizeConfig,
  DEFAULT_CONFIG,
  DRAFT_STORAGE_KEY,
  LEGACY_STORAGE_KEY,
  type BirthdayConfig,
} from "./birthdayConfig";

/**
 * Shareable-link + draft persistence.
 *
 * A whole BirthdayConfig is serialized into a compact, URL-safe token and
 * carried in the URL **hash** (`/s#c=<token>`), so the surprise works with no
 * database, no API and no account — opening the link rehydrates the exact
 * customized experience on the receiver's device.
 */

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(bin)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

/** Encode a config into a URL-safe token (UTF-8 JSON → base64url). */
export function encodeConfig(cfg: BirthdayConfig): string {
  const json = JSON.stringify(sanitizeConfig(cfg));
  return bytesToBase64Url(new TextEncoder().encode(json));
}

/** Decode a token back into a sanitized config, or null if invalid. */
export function decodeConfig(token: string): BirthdayConfig | null {
  try {
    const json = new TextDecoder().decode(base64UrlToBytes(token.trim()));
    return sanitizeConfig(JSON.parse(json));
  } catch {
    return null;
  }
}

/** Full shareable URL for a config, e.g. https://…/s#c=eyJ2Ijox… */
export function buildShareUrl(cfg: BirthdayConfig, origin?: string): string {
  const base =
    origin ??
    (typeof window !== "undefined" ? window.location.origin : "");
  return `${base}/s#c=${encodeConfig(cfg)}`;
}

/**
 * Read the config from a location hash. Accepts `#c=<token>` (current) and a
 * bare `#<token>`. Returns null when there is no usable config — callers
 * should fall back to DEFAULT_CONFIG rather than erroring.
 */
export function decodeConfigFromHash(hash: string): BirthdayConfig | null {
  if (!hash) return null;
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const token = raw.startsWith("c=") ? raw.slice(2) : raw;
  if (!token) return null;
  return decodeConfig(token);
}

export function readConfigFromLocation(): BirthdayConfig | null {
  if (typeof window === "undefined") return null;
  return decodeConfigFromHash(window.location.hash);
}

/* ---------------- draft persistence (localStorage) ---------------- */

/** Load the studio draft, migrating the pre-upgrade editor format if found. */
export function loadDraft(): BirthdayConfig | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw) return sanitizeConfig(JSON.parse(raw));
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const old = JSON.parse(legacy) as Record<string, unknown>;
      return sanitizeConfig({
        name: old.name,
        message: old.message,
        signature: old.signature,
        signatureCaption: old.signatureCaption,
      });
    }
  } catch {
    /* storage unavailable or malformed — treat as no draft */
  }
  return null;
}

export function saveDraft(cfg: BirthdayConfig): void {
  try {
    window.localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify(sanitizeConfig(cfg))
    );
  } catch {
    /* storage may be unavailable; the in-memory config still works */
  }
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/* ---------------- JSON export / import ---------------- */

export function configToJson(cfg: BirthdayConfig): string {
  return JSON.stringify(sanitizeConfig(cfg), null, 2);
}

/** Parse an imported JSON string; null when it isn't a valid config. */
export function parseConfigJson(text: string): BirthdayConfig | null {
  try {
    const parsed = JSON.parse(text) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    // Require at least a plausible payload so random JSON isn't "valid".
    const looksLikeConfig =
      typeof parsed.message === "string" || typeof parsed.name === "string";
    if (!looksLikeConfig) return null;
    return sanitizeConfig(parsed, DEFAULT_CONFIG);
  } catch {
    return null;
  }
}
