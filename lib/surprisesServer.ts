import { sanitizeConfig, type BirthdayConfig } from "./birthdayConfig";
import { isValidSlug, randomSlugSuffix, slugCandidates, slugifyName } from "./slug";

/**
 * Server-side storage for personalized surprises (Supabase/PostgREST).
 *
 * Generated share links are short and readable — `/b/ayesha` — so the
 * configuration itself is stored in the `birthday_surprises` table keyed
 * by the recipient slug, and resolved when the link is opened on any
 * device. This module is only ever imported from server code (API routes
 * and the `/b/[slug]` page); it talks to Supabase with plain `fetch`, so
 * no extra dependency is needed.
 *
 * Environment: `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`
 * (the publishable/anon key — Row Level Security limits it to SELECT and
 * INSERT on this one table; the service-role key is never used here).
 */

const TABLE = "birthday_surprises";

function supabaseUrl(): string | null {
  const url =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  return url ? url.replace(/\/+$/, "") : null;
}

function anonKey(): string | null {
  return (
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    null
  );
}

/** True when both Supabase settings are present. */
export function isStorageConfigured(): boolean {
  return Boolean(supabaseUrl() && anonKey());
}

function restHeaders(extra?: Record<string, string>): Record<string, string> {
  const key = anonKey() as string;
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

/** Fetch the stored config for a slug, or null when no surprise matches. */
export async function getSurpriseBySlug(
  slug: string
): Promise<BirthdayConfig | null> {
  if (!isValidSlug(slug)) return null;
  const url = supabaseUrl();
  if (!url) throw new Error("Supabase is not configured");

  const res = await fetch(
    `${url}/rest/v1/${TABLE}?select=config&slug=eq.${encodeURIComponent(
      slug
    )}&limit=1`,
    { headers: restHeaders(), cache: "no-store" }
  );
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Supabase lookup failed (${res.status})`);
  }
  const rows = (await res.json().catch(() => [])) as Array<{
    config?: unknown;
  }>;
  if (!rows.length || rows[0].config == null) return null;
  return sanitizeConfig(rows[0].config);
}

/**
 * Store a config under the recipient's slug, appending a short suffix when
 * the clean slug is already taken (`ayesha`, then `ayesha-2`, `ayesha-3`, …,
 * finally a short random suffix). Returns the slug that was stored.
 */
export async function createSurprise(
  configInput: BirthdayConfig
): Promise<string> {
  const url = supabaseUrl();
  if (!url) throw new Error("Supabase is not configured");

  const config = sanitizeConfig(configInput);
  const base = slugifyName(config.name);
  const candidates = slugCandidates(base);
  // last-resort candidates with a short random tag
  for (let i = 0; i < 6; i++) candidates.push(`${base}-${randomSlugSuffix(4)}`);

  for (const slug of candidates) {
    if (!isValidSlug(slug)) continue;
    const res = await fetch(`${url}/rest/v1/${TABLE}`, {
      method: "POST",
      headers: restHeaders({ Prefer: "return=minimal" }),
      body: JSON.stringify({ slug, config }),
      cache: "no-store",
    });
    if (res.status === 201) return slug;
    if (res.status === 409) continue; // slug taken — try the next candidate
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Supabase insert failed (${res.status})${detail ? `: ${detail.slice(0, 160)}` : ""}`
    );
  }
  throw new Error("Could not find a free slug for this name");
}
