"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import Background from "@/components/Background";
import RosePetalsCanvas from "@/components/RosePetalsCanvas";
import Scene1Intro from "@/components/Scene1Intro";
import LoveLetter from "@/components/LoveLetter";
import Scene4Surprise from "@/components/Scene4Surprise";
import MusicPlayer from "@/components/MusicPlayer";
import ScrollHint from "@/components/ScrollHint";
import { DEFAULT_CONFIG, sanitizeConfig, type BirthdayConfig } from "@/lib/birthdayConfig";
import { readConfigFromLocation } from "@/lib/share";
import { getTheme, themeStyle } from "@/lib/themes";

/**
 * The birthday film: an elegant loading veil, then Scene 1 (intro) →
 * Scene 2+3 (the hand-written letter) → Scene 4 (finale).
 *
 * Petals and the themed backdrop run continuously behind everything; the
 * soundtrack player floats above all scenes (never autoplays).
 *
 * Config sources:
 * - `initialConfig` — resolved server-side from a short slug link
 *   (`/b/ayesha`), stored in Supabase.
 * - `hydrateFromHash` — legacy `/s#c=…` links and the default demo, where
 *   the config is read from the URL hash client-side.
 */
export default function SurpriseFilm({
  initialConfig,
  hydrateFromHash = false,
}: {
  initialConfig?: BirthdayConfig;
  hydrateFromHash?: boolean;
}) {
  const [config, setConfig] = useState<BirthdayConfig>(
    initialConfig ?? DEFAULT_CONFIG
  );
  const [ready, setReady] = useState(false);

  const [loading, setLoading] = useState(true);
  const [letterActive, setLetterActive] = useState(false);
  const [letterDone, setLetterDone] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const letterRef = useRef<HTMLElement | null>(null);
  const finaleRef = useRef<HTMLDivElement | null>(null);
  const finaleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const replayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ---- Hydrate the shared config from the URL hash (legacy /s links) ---- */
  useEffect(() => {
    if (hydrateFromHash) {
      const fromHash = readConfigFromLocation();
      if (fromHash) setConfig(sanitizeConfig(fromHash));
    }
    setReady(true);
  }, [hydrateFromHash]);

  /* ---- Personalize the tab title for the recipient ---- */
  useEffect(() => {
    if (ready) {
      document.title = `${config.headline}, ${config.name} ♡`;
    }
  }, [ready, config.headline, config.name]);

  /* ---- Loading veil: wait for config + webfonts, with a floor
         so the veil never flashes by too quickly. ---- */
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? (document as Document & { fonts: FontFaceSet }).fonts.ready
        : Promise.resolve();
    const minTime = new Promise((r) => setTimeout(r, 900));
    Promise.all([fontsReady, minTime]).then(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [ready]);

  /* ---- Kick off the letter sequence when its scene scrolls into view ---- */
  useEffect(() => {
    const el = letterRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setLetterActive(true);
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const scrollToLetter = useCallback(() => {
    letterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleLetterComplete = useCallback(() => {
    setLetterDone(true);
    // let the signature settle for a breath, then glide to the finale
    finaleTimer.current = setTimeout(() => {
      finaleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 2200);
  }, []);

  const handleReplay = useCallback(() => {
    setLetterDone(false);
    setLetterActive(false);
    setReplayKey((k) => k + 1); // remounts LoveLetter → fresh envelope
    scrollToLetter();
    // activate once the remounted letter has settled into view
    replayTimer.current = setTimeout(() => setLetterActive(true), 950);
  }, [scrollToLetter]);

  useEffect(() => {
    return () => {
      if (finaleTimer.current) clearTimeout(finaleTimer.current);
      if (replayTimer.current) clearTimeout(replayTimer.current);
    };
  }, []);

  const theme = getTheme(config.theme);

  return (
    <main
      style={themeStyle(theme)}
      className="relative min-h-[100svh] overflow-x-clip"
    >
      {/* continuous themed backdrop + falling petals */}
      <Background />
      <RosePetalsCanvas
        className="pointer-events-none fixed inset-0 z-[15]"
        colors={theme.petalColors}
      />

      {/* ---------- SCENE 1 · cinematic intro ---------- */}
      <Scene1Intro
        headline={config.headline}
        name={config.name}
        onBegin={scrollToLetter}
      />

      {/* ---------- SCENE 2 + 3 · the hand-written letter ---------- */}
      <section
        ref={letterRef}
        id="letter"
        className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 py-24"
      >
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start pt-14">
          <span
            className="font-serif italic text-rose-blush/80"
            style={{ fontSize: "clamp(13px, 3vw, 18px)", letterSpacing: "0.35em" }}
          >
            A LETTER FOR YOU
          </span>
          <span className="mt-3 h-px w-24 bg-gradient-to-r from-transparent via-champagne/60 to-transparent" />
        </div>

        <LoveLetter
          key={replayKey}
          message={config.message}
          signature={config.signature}
          signatureCaption={config.signatureCaption}
          active={letterActive}
          onComplete={handleLetterComplete}
        />
      </section>

      {/* ---------- SCENE 4 · final surprise ---------- */}
      {letterDone && (
        <div ref={finaleRef} id="finale">
          <Scene4Surprise
            closingLine={config.closing}
            name={config.name}
            onReplay={handleReplay}
          />
        </div>
      )}

      {/* floating player + scroll cue (both respect reduced motion via CSS) */}
      {!loading && <ScrollHint />}
      <MusicPlayer />

      {/* quiet invitation to make your own */}
      <a
        href="/create"
        className="fixed bottom-5 left-5 z-40 font-serif text-xs italic text-ivory/45 transition-colors hover:text-ivory/85"
      >
        Made with Birthday Wishes — create yours
      </a>

      {/* ---------- loading veil ---------- */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="veil"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-burgundy-deep"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          >
            <motion.div
              animate={{ scale: [1, 1.14, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart size={34} className="text-rose-blush" fill="currentColor" />
            </motion.div>
            <p className="font-script mt-5 text-3xl text-ivory">
              For {config.name} <span className="text-champagne-light">♡</span>
            </p>
            <motion.div
              className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-ivory/10"
              role="progressbar"
              aria-label="Loading your surprise"
            >
              <motion.div
                className="h-full w-1/3 rounded-full bg-gradient-to-r from-rose-dusty to-champagne-light"
                animate={{ x: ["-110%", "320%"] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
            <p className="mt-4 font-serif text-sm italic text-ivory/60">
              petals are gathering…
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
