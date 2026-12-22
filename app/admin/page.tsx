import { redirect } from "next/navigation";

/**
 * The old single-person editor route now forwards to the universal
 * creation studio, so existing bookmarks keep working.
 *
 * `force-dynamic` matters here: a prerendered static page that calls
 * redirect() during build can be served as a bare 307 with no Location
 * header by Next 14. Rendering on demand guarantees a real redirect.
 */
export const dynamic = "force-dynamic";

export default function AdminPage() {
  redirect("/create");
}
