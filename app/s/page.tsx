import SurpriseFilm from "@/components/SurpriseFilm";

/**
 * Legacy/demo film route. Older shared links carry their configuration in
 * the URL hash (`/s#c=…`) and keep working here; newly generated links use
 * the short slug form (`/b/ayesha`) instead — see `app/b/[slug]`.
 * Opening `/s` with no hash plays the default demo experience.
 */
export default function SurprisePage() {
  return <SurpriseFilm hydrateFromHash />;
}
