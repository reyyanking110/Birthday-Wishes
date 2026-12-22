"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Eye,
  Heart,
  Link2,
  Loader2,
  RotateCcw,
  Share2,
  Sparkles,
  Upload,
} from "lucide-react";
import Background from "@/components/Background";
import RosePetalsCanvas from "@/components/RosePetalsCanvas";
import {
  DEFAULT_CONFIG,
  LIMITS,
  sanitizeConfig,
  type BirthdayConfig,
} from "@/lib/birthdayConfig";
import {
  buildShareUrl,
  clearDraft,
  configToJson,
  loadDraft,
  parseConfigJson,
  saveDraft,
} from "@/lib/share";
import { THEMES, THEME_LIST, getTheme, isThemeId, themeStyle } from "@/lib/themes";
import { slugifyName } from "@/lib/slug";

const fieldCls =
  "w-full rounded-xl border border-champagne/25 bg-burgundy-ink/60 px-4 py-3 font-serif text-ivory placeholder:text-ivory/35 outline-none transition-colors focus:border-champagne/70 focus:bg-burgundy-deep";

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-serif text-[13px] tracking-[0.22em] text-rose-blush"
      >
        {label}
      </label>
      {children}
      {hint ? (
        <p className="mt-1.5 font-serif text-[13px] italic text-ivory/45">{hint}</p>
      ) : null}
    </div>
  );
}

export default function CreatePage() {
  const [cfg, setCfg] = useState<BirthdayConfig>(DEFAULT_CONFIG);
  const [mounted, setMounted] = useState(false);
  const [restoredDraft, setRestoredDraft] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);

  const loadedRef = useRef(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ---- restore draft / incoming theme once, on the client ---- */
  useEffect(() => {
    const draft = loadDraft();
    const themeParam = new URLSearchParams(window.location.search).get("theme");
    let initial = draft ?? { ...DEFAULT_CONFIG };
    if (themeParam && isThemeId(themeParam)) {
      initial = { ...initial, theme: themeParam };
    }
    setCfg(sanitizeConfig(initial));
    setRestoredDraft(!!draft);
    setCanShare(
      typeof navigator !== "undefined" &&
        "share" in navigator &&
        typeof (navigator as unknown as { share?: unknown }).share === "function"
    );
    loadedRef.current = true;
    setMounted(true);
  }, []);

  /* ---- autosave the draft (debounced) ---- */
  useEffect(() => {
    if (!loadedRef.current) return;
    const t = setTimeout(() => saveDraft(cfg), 400);
    return () => clearTimeout(t);
  }, [cfg]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const update = <K extends keyof BirthdayConfig>(key: K, value: BirthdayConfig[K]) => {
    setCfg((prev) => ({ ...prev, [key]: value }));
    setShareUrl(null);
    setCopied(false);
  };

  const handleGenerate = async () => {
    if (generating) return;
    const clean = sanitizeConfig(cfg);
    setCfg(clean);
    saveDraft(clean);
    setShareUrl(null);
    setCopied(false);
    setGenerateError(null);
    setGenerating(true);
    try {
      const res = await fetch("/api/surprises", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config: clean }),
      });
      const data = (await res.json().catch(() => null)) as {
        slug?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.slug) {
        throw new Error(data?.error || "Your link could not be created.");
      }
      setShareUrl(`${window.location.origin}/b/${data.slug}`);
    } catch {
      setGenerateError(
        "We couldn't create your link just now — please check your connection and try again. Your draft is safe on this device."
      );
    } finally {
      setGenerating(false);
    }
  };

  const copyLink = async () => {
    if (!shareUrl) return;
    let ok = false;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = shareUrl;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleShare = async () => {
    if (!shareUrl) return;
    const nav = navigator as unknown as {
      share?: (data: { title?: string; text?: string; url?: string }) => Promise<void>;
    };
    if (nav.share) {
      try {
        await nav.share({
          title: `A birthday surprise for ${cfg.name}`,
          text: "Someone made you a little birthday film ♡",
          url: shareUrl,
        });
        return;
      } catch {
        /* user cancelled or share failed — fall through to copy */
      }
    }
    void copyLink();
  };

  const handleExport = () => {
    try {
      const blob = new Blob([configToJson(cfg)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "birthday-wishes.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setImportError("Export isn't available in this browser right now.");
    }
  };

  const applyImport = (text: string) => {
    const parsed = parseConfigJson(text);
    if (!parsed) {
      setImportError(
        "That doesn't look like a Birthday Wishes configuration. Export one from this page and try importing it again."
      );
      return;
    }
    setCfg(parsed);
    setImportText("");
    setImportError(null);
    setShareUrl(null);
    setCopied(false);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      applyImport(text);
    } catch {
      setImportError("Could not read that file. Please try a .json export.");
    }
  };

  const handleReset = () => {
    clearDraft();
    setCfg({ ...DEFAULT_CONFIG });
    setShareUrl(null);
    setCopied(false);
    setImportError(null);
    setRestoredDraft(false);
  };

  const theme = getTheme(cfg.theme);
  const previewLines = cfg.message
    .split("\n")
    .filter((l) => l.trim().length > 0)
    .slice(0, 2);

  return (
    <div
      style={themeStyle(THEMES.romantic)}
      className="relative min-h-screen overflow-x-clip"
    >
      <Background />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-serif text-sm text-ivory/70 transition-colors hover:text-ivory"
        >
          <ArrowLeft size={16} /> Back to Birthday Wishes
        </Link>

        <div className="mt-6 flex flex-col gap-2">
          <h1
            className="gold-text font-display font-semibold leading-[1.05]"
            style={{ fontSize: "clamp(34px, 6vw, 56px)" }}
          >
            Create Your Surprise
          </h1>
          <p className="max-w-xl font-serif italic text-ivory/70" style={{ fontSize: 17, lineHeight: 1.6 }}>
            Write your words, choose a mood, and watch it come alive — then
            send it anywhere with one link.
          </p>
          {restoredDraft && (
            <p className="flex items-center gap-1.5 font-serif text-sm text-champagne-light">
              <Check size={14} /> Your last draft was restored on this device.
            </p>
          )}
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
          {/* ------------------------------ form ------------------------------ */}
          <section className="glass-panel rounded-[28px] p-6 shadow-2xl sm:p-8" aria-label="Birthday customization form">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                id="f-name"
                label="BIRTHDAY PERSON'S NAME"
                hint={`Your link will look like /b/${slugifyName(cfg.name)}`}
              >
                <input
                  id="f-name"
                  value={cfg.name}
                  maxLength={LIMITS.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={fieldCls}
                  placeholder="e.g. Ayesha"
                  style={{ fontSize: 18 }}
                  autoComplete="off"
                />
              </Field>
              <Field id="f-headline" label="GREETING HEADLINE" hint="The big greeting on the opening screen.">
                <input
                  id="f-headline"
                  value={cfg.headline}
                  maxLength={LIMITS.headline}
                  onChange={(e) => update("headline", e.target.value)}
                  className={fieldCls}
                  placeholder="Happy Birthday"
                  style={{ fontSize: 18 }}
                  autoComplete="off"
                />
              </Field>
            </div>

            <div className="mt-6">
              <Field
                id="f-message"
                label="THE BIRTHDAY MESSAGE"
                hint="Written by hand, word for word. Blank lines become new paragraphs; the pen pauses at punctuation."
              >
                <textarea
                  id="f-message"
                  value={cfg.message}
                  maxLength={LIMITS.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={fieldCls}
                  rows={10}
                  placeholder={"To my dearest…"}
                  style={{ fontSize: 17, lineHeight: 1.7 }}
                />
                <p className="mt-1.5 text-right font-serif text-[13px] text-ivory/45">
                  {cfg.message.length} / {LIMITS.message} characters
                </p>
              </Field>
            </div>

            <div className="mt-2 grid gap-6 sm:grid-cols-2">
              <Field id="f-closing" label="CLOSING LINE" hint="The farewell just before their name in the finale.">
                <input
                  id="f-closing"
                  value={cfg.closing}
                  maxLength={LIMITS.closing}
                  onChange={(e) => update("closing", e.target.value)}
                  className={fieldCls}
                  placeholder="Keep Blooming,"
                  style={{ fontSize: 18 }}
                  autoComplete="off"
                />
              </Field>
              <Field
                id="f-signature"
                label="YOUR SIGNATURE"
                hint="Appears in script when the letter ends."
              >
                <input
                  id="f-signature"
                  value={cfg.signature}
                  maxLength={LIMITS.signature}
                  onChange={(e) => update("signature", e.target.value)}
                  className={fieldCls}
                  placeholder="Your name"
                  style={{ fontSize: 18 }}
                  autoComplete="off"
                />
              </Field>
            </div>

            <div className="mt-6">
              <Field id="f-caption" label="SIGNATURE CAPTION (OPTIONAL)">
                <input
                  id="f-caption"
                  value={cfg.signatureCaption}
                  maxLength={LIMITS.signatureCaption}
                  onChange={(e) => update("signatureCaption", e.target.value)}
                  className={fieldCls}
                  placeholder="forever & always"
                  style={{ fontSize: 17 }}
                  autoComplete="off"
                />
              </Field>
            </div>

            {/* theme picker */}
            <fieldset className="mt-8">
              <legend className="mb-3 font-serif text-[13px] tracking-[0.22em] text-rose-blush">
                CHOOSE A THEME
              </legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Visual theme">
                {THEME_LIST.map((t) => {
                  const selected = cfg.theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => update("theme", t.id)}
                      style={themeStyle(t)}
                      className={`group relative overflow-hidden rounded-2xl text-left ring-2 transition-all focus:outline-none focus-visible:ring-champagne-light ${
                        selected ? "ring-champagne" : "ring-transparent hover:ring-champagne/40"
                      }`}
                    >
                      <span
                        className="block h-20"
                        style={{
                          background:
                            "radial-gradient(120% 140% at 50% 0%, rgb(var(--c-burgundy-rich)) 0%, rgb(var(--c-burgundy-deep)) 65%, rgb(var(--c-burgundy-ink)) 100%)",
                        }}
                      >
                        <span className="flex h-full flex-col items-center justify-center gap-1.5">
                          <span className="font-script text-xl leading-none text-rose-blush">♡</span>
                          <span className="flex gap-1">
                            {t.swatch.map((hex) => (
                              <span
                                key={hex}
                                className="h-2.5 w-2.5 rounded-full ring-1 ring-white/25"
                                style={{ background: hex }}
                              />
                            ))}
                          </span>
                        </span>
                      </span>
                      <span className="block bg-burgundy-deep/70 px-3 py-2.5 backdrop-blur-sm">
                        <span className="flex items-center justify-between font-display text-[13px] font-semibold text-ivory">
                          {t.label}
                          {selected && <Check size={14} className="text-champagne-light" />}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 font-serif text-[13px] italic text-ivory/45">{theme.tagline}</p>
            </fieldset>

            {/* actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={generating}
                aria-busy={generating}
                className="inline-flex items-center gap-2 rounded-full border border-champagne/60 bg-burgundy/70 px-7 py-3.5 font-serif text-ivory transition-all hover:border-champagne hover:bg-burgundy disabled:cursor-wait disabled:opacity-70"
                style={{ fontSize: 16.5 }}
              >
                {generating ? (
                  <Loader2 size={17} className="animate-spin text-champagne-light" />
                ) : (
                  <Sparkles size={17} className="text-champagne-light" />
                )}
                {generating ? "Creating your link…" : "Generate Birthday Surprise"}
              </button>
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-3.5 font-serif text-ivory/80 transition-colors hover:border-ivory/50 hover:text-ivory"
                style={{ fontSize: 15.5 }}
              >
                <Download size={16} /> Export JSON
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/15 px-5 py-3.5 font-serif text-ivory/60 transition-colors hover:border-ivory/40 hover:text-ivory"
                style={{ fontSize: 15.5 }}
              >
                <RotateCcw size={15} /> Start over
              </button>
            </div>
            <p className="mt-3 font-serif text-[13px] italic text-ivory/45">
              Your draft autosaves in this browser — no account needed.
            </p>
            {generateError && (
              <p role="alert" className="mt-3 font-serif text-sm italic text-rose-blush">
                {generateError}
              </p>
            )}

            {/* share panel */}
            <AnimatePresence>
              {shareUrl && (
                <motion.div
                  key="share"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-panel mt-7 rounded-2xl p-5"
                  role="region"
                  aria-label="Your shareable link"
                >
                  <p className="flex items-center gap-2 font-serif text-[13px] tracking-[0.22em] text-rose-blush">
                    <Link2 size={14} className="text-champagne-light" /> YOUR SHAREABLE LINK
                  </p>
                  <input
                    readOnly
                    value={shareUrl}
                    onFocus={(e) => e.target.select()}
                    aria-label="Shareable birthday surprise link"
                    className="mt-3 w-full truncate rounded-xl border border-champagne/30 bg-burgundy-ink/70 px-4 py-3 font-mono text-[12.5px] text-ivory/90 outline-none"
                  />
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={copyLink}
                      className="inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-burgundy/60 px-6 py-3 font-serif text-ivory transition-all hover:border-champagne hover:bg-burgundy"
                      style={{ fontSize: 15.5 }}
                    >
                      {copied ? <Check size={16} className="text-champagne-light" /> : <Copy size={16} />}
                      {copied ? "Link copied" : "Copy Link"}
                    </button>
                    {canShare && (
                      <button
                        type="button"
                        onClick={handleShare}
                        className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-6 py-3 font-serif text-ivory/85 transition-colors hover:border-ivory/50 hover:text-ivory"
                        style={{ fontSize: 15.5 }}
                      >
                        <Share2 size={16} /> Share
                      </button>
                    )}
                    <a
                      href={shareUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-6 py-3 font-serif text-ivory/85 transition-colors hover:border-ivory/50 hover:text-ivory"
                      style={{ fontSize: 15.5 }}
                    >
                      <Eye size={16} /> Open preview
                    </a>
                  </div>
                  <p className="mt-4 flex items-start gap-2 font-serif text-[13.5px] italic leading-relaxed text-ivory/55">
                    <Heart size={13} className="mt-1 shrink-0 text-rose-dusty" fill="currentColor" />
                    Your surprise is saved under this short personal link —
                    anyone who opens it, on any device, sees exactly what
                    you made. No account needed.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* import */}
            <div className="mt-8 border-t border-champagne/15 pt-6">
              <p className="font-serif text-[13px] tracking-[0.22em] text-rose-blush">
                IMPORT A CONFIGURATION
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label
                  htmlFor="import-file"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 font-serif text-sm text-ivory/85 transition-colors hover:border-ivory/50 hover:text-ivory"
                >
                  <Upload size={15} /> Choose JSON file
                </label>
                <input
                  id="import-file"
                  type="file"
                  accept=".json,application/json"
                  className="sr-only"
                  onChange={handleImportFile}
                />
                <span className="font-serif text-sm italic text-ivory/45">…or paste JSON below</span>
              </div>
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                rows={3}
                placeholder={'{ "v": 1, "name": "…", "message": "…" }'}
                aria-label="Paste configuration JSON"
                className={`${fieldCls} mt-3 font-mono`}
                style={{ fontSize: 12.5 }}
              />
              <button
                type="button"
                onClick={() => applyImport(importText)}
                disabled={importText.trim().length === 0}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 font-serif text-sm text-ivory/85 transition-colors hover:border-ivory/50 hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Upload size={14} /> Import pasted JSON
              </button>
              {importError && (
                <p role="alert" className="mt-3 font-serif text-sm italic text-rose-blush">
                  {importError}
                </p>
              )}
            </div>
          </section>

          {/* ------------------------------ preview ------------------------------ */}
          <aside className="lg:sticky lg:top-8" aria-label="Live preview">
            <div
              style={themeStyle(theme)}
              className="relative h-[430px] overflow-hidden rounded-[28px] shadow-2xl ring-1 ring-champagne/25"
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 120% at 50% 0%, rgb(var(--c-burgundy) / 0.55) 0%, rgb(var(--c-burgundy-ink)) 45%, rgb(var(--c-burgundy-deep)) 75%, #0d0309 100%)",
                }}
              />
              <RosePetalsCanvas
                className="absolute inset-0"
                density={0.55}
                colors={theme.petalColors}
              />
              <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                <p
                  className="font-serif italic text-rose-blush"
                  style={{ fontSize: 12.5, letterSpacing: "0.3em" }}
                >
                  A LETTER WRITTEN JUST FOR YOU
                </p>
                <p
                  className="gold-text font-display mt-3 font-semibold leading-[1.02]"
                  style={{ fontSize: "clamp(30px, 4.5vw, 44px)" }}
                >
                  {cfg.headline || DEFAULT_CONFIG.headline}
                </p>
                <p
                  className="font-script mt-1 text-rose-blush"
                  style={{ fontSize: "clamp(40px, 6vw, 58px)", lineHeight: 1.05 }}
                >
                  {cfg.name || DEFAULT_CONFIG.name}{" "}
                  <span className="text-champagne-light">♡</span>
                </p>
                <div className="paper-texture mt-6 w-full max-w-[270px] -rotate-1 rounded-xl px-5 py-4 text-left shadow-[0_20px_45px_-14px_rgba(0,0,0,0.7)]">
                  <p
                    className="font-script line-clamp-3 text-ink"
                    style={{ fontSize: 16.5, lineHeight: 1.55 }}
                  >
                    {previewLines.join(" ") || "Your words will appear here, written by hand…"}
                  </p>
                </div>
              </div>
            </div>

            {mounted && (
              <a
                href={buildShareUrl(cfg)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-champagne/45 bg-burgundy/50 px-6 py-3 font-serif text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:bg-burgundy"
                style={{ fontSize: 15.5 }}
              >
                <Eye size={16} className="text-champagne-light" />
                Open the full film preview
              </a>
            )}
            <p className="mt-3 font-serif text-[13px] italic leading-relaxed text-ivory/50">
              The preview updates as you type. The full experience — envelope,
              handwriting, finale — is what your link opens.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
