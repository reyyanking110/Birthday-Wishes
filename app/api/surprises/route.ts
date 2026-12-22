import { NextResponse } from "next/server";
import { sanitizeConfig } from "@/lib/birthdayConfig";
import { createSurprise, isStorageConfigured } from "@/lib/surprisesServer";

/**
 * POST /api/surprises  { config }  →  { slug, path }
 *
 * Stores a studio configuration under the recipient's name slug
 * (`ayesha`, or `ayesha-2` when taken) so the shareable link stays short
 * and readable: `/b/ayesha`. The configuration never appears in the URL.
 */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isStorageConfigured()) {
    return NextResponse.json(
      { error: "Surprise storage is not configured on this deployment." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Expected a JSON body with a surprise configuration." },
      { status: 400 }
    );
  }

  const raw =
    body && typeof body === "object" && "config" in body
      ? (body as { config?: unknown }).config
      : body;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return NextResponse.json(
      { error: "Missing surprise configuration." },
      { status: 400 }
    );
  }

  const rawObj = raw as Record<string, unknown>;
  const hasName = typeof rawObj.name === "string" && rawObj.name.trim().length > 0;
  const hasMessage =
    typeof rawObj.message === "string" && rawObj.message.trim().length > 0;
  if (!hasName && !hasMessage) {
    return NextResponse.json(
      { error: "A surprise needs at least a recipient name or a message." },
      { status: 400 }
    );
  }

  const config = sanitizeConfig(raw);
  try {
    const slug = await createSurprise(config);
    return NextResponse.json({ slug, path: `/b/${slug}` }, { status: 201 });
  } catch (error) {
    console.error("[api/surprises] create failed:", error);
    return NextResponse.json(
      { error: "Could not save your surprise link. Please try again." },
      { status: 500 }
    );
  }
}
