import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Sparkles } from "lucide-react";
import Background from "@/components/Background";
import SurpriseFilm from "@/components/SurpriseFilm";
import type { BirthdayConfig } from "@/lib/birthdayConfig";
import { getSurpriseBySlug, isStorageConfigured } from "@/lib/surprisesServer";
import { THEMES, themeStyle } from "@/lib/themes";

/**
 * Short personalized link: `/b/ayesha`.
 *
 * The recipient's name becomes the slug; the full configuration is stored
 * server-side (Supabase) under that slug and resolved here, so the link
 * opens the exact surprise on any device — no encoded JSON in the URL.
 *
 * Rendered on demand (`force-dynamic`): surprises are created after deploy,
 * so slugs can never be known at build time.
 */
export const dynamic = "force-dynamic";

type Resolution =
  | { status: "found"; config: BirthdayConfig }
  | { status: "missing" }
  | { status: "unavailable" };

const resolveSlug = cache(async (slug: string): Promise<Resolution> => {
  if (!isStorageConfigured()) return { status: "unavailable" };
  try {
    const config = await getSurpriseBySlug(slug);
    return config ? { status: "found", config } : { status: "missing" };
  } catch {
    return { status: "unavailable" };
  }
});

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const resolution = await resolveSlug(params.slug);
  if (resolution.status === "found") {
    const { config } = resolution;
    return {
      title: `${config.headline}, ${config.name} ♡ — Birthday Wishes`,
      description:
        "Someone made you a cinematic birthday film — a wax-sealed letter written by hand, just for you.",
    };
  }
  return {
    title: "A birthday surprise — Birthday Wishes",
    description:
      "Someone made you a cinematic birthday film. Open your personal link to watch it.",
  };
}

function FallbackPanel({ unavailable }: { unavailable: boolean }) {
  return (
    <main
      style={themeStyle(THEMES.romantic)}
      className="relative flex min-h-[100svh] items-center justify-center overflow-x-clip px-4 py-16"
    >
      <Background />
      <div className="glass-panel relative z-10 w-full max-w-md rounded-[28px] p-8 text-center shadow-2xl sm:p-10">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-champagne/40 bg-burgundy/60">
          <Heart size={24} className="text-rose-blush" fill="currentColor" />
        </span>
        <h1 className="gold-text font-display mt-5 text-3xl font-semibold leading-tight">
          {unavailable
            ? "This surprise is having a little nap"
            : "This surprise link seems incomplete"}
        </h1>
        <p
          className="mx-auto mt-3 max-w-sm font-serif italic text-ivory/70"
          style={{ fontSize: 16, lineHeight: 1.65 }}
        >
          {unavailable
            ? "The surprise vault is unreachable right now. Please try again in a moment — your film will be waiting."
            : "We couldn't find a birthday surprise at this address. Double-check the link you were sent — the name comes right after /b/."}
        </p>
        <Link
          href="/create"
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-champagne/60 bg-burgundy/70 px-6 py-3 font-serif text-ivory transition-all hover:border-champagne hover:bg-burgundy"
        >
          <Sparkles size={16} className="text-champagne-light" />
          Create your own surprise
        </Link>
      </div>
    </main>
  );
}

export default async function SlugSurprisePage({
  params,
}: {
  params: { slug: string };
}) {
  const resolution = await resolveSlug(params.slug);
  if (resolution.status === "found") {
    return <SurpriseFilm initialConfig={resolution.config} />;
  }
  return <FallbackPanel unavailable={resolution.status === "unavailable"} />;
}
