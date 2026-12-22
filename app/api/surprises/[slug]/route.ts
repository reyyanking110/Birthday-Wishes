import { NextResponse } from "next/server";
import { isValidSlug } from "@/lib/slug";
import { getSurpriseBySlug, isStorageConfigured } from "@/lib/surprisesServer";

/**
 * GET /api/surprises/<slug>  →  { slug, config }
 *
 * Resolves a short slug link (`/b/ayesha`) back to its stored configuration.
 * The `/b/[slug]` page resolves server-side directly; this endpoint keeps
 * the same lookup available to clients and health checks.
 */
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid surprise slug." }, { status: 404 });
  }
  if (!isStorageConfigured()) {
    return NextResponse.json(
      { error: "Surprise storage is not configured on this deployment." },
      { status: 503 }
    );
  }
  try {
    const config = await getSurpriseBySlug(slug);
    if (!config) {
      return NextResponse.json(
        { error: "No surprise found for this slug." },
        { status: 404 }
      );
    }
    return NextResponse.json({ slug, config });
  } catch (error) {
    console.error("[api/surprises] lookup failed:", error);
    return NextResponse.json(
      { error: "Could not load that surprise right now." },
      { status: 502 }
    );
  }
}
