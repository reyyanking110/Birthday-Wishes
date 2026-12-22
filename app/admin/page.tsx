"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Heart, RotateCcw, Save } from "lucide-react";
import Background from "@/components/Background";
import { useLetter } from "@/lib/useLetter";
import { defaultLetter, type LetterConfig } from "@/lib/letterConfig";

/**
 * Owner's letter editor.
 *
 * Everything saved here is stored in this browser's localStorage and used by
 * the home page's hand-writing animation — the animation writes EXACTLY the
 * text entered here, character by character, with nothing skipped or changed.
 */
export default function AdminPage() {
  const { letter, ready, saveLetter, resetLetter } = useLetter();
  const [draft, setDraft] = useState<LetterConfig>(letter);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (ready) setDraft(letter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(letter);

  const handleSave = () => {
    saveLetter(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  const handleReset = () => {
    resetLetter();
    setDraft(defaultLetter);
  };

  const field =
    "w-full rounded-xl border border-champagne/25 bg-burgundy-ink/70 px-4 py-3 font-serif text-ivory placeholder:text-ivory/35 outline-none transition-colors focus:border-champagne/70 focus:bg-burgundy-deep";

  return (
    <main className="relative min-h-[100svh] px-4 py-10 sm:px-6">
      <Background />

      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-serif text-sm text-ivory/70 transition-colors hover:text-ivory"
        >
          <ArrowLeft size={16} /> Back to the surprise
        </Link>

        <h1 className="gold-text font-display mt-6 text-3xl font-semibold sm:text-4xl">
          Letter Editor
        </h1>
        <p className="mt-3 max-w-xl font-serif text-ivory/75" style={{ fontSize: 17, lineHeight: 1.6 }}>
          Write the message below and it will be hand-written, character by
          character, in the letter scene — exactly as typed, with nothing
          skipped or shortened. Blank lines become new paragraphs, and the
          hand pauses naturally at punctuation.
        </p>

        <div className="glass-panel mt-8 rounded-3xl p-5 shadow-2xl sm:p-8">
          <label className="mb-2 block font-serif text-sm tracking-[0.2em] text-rose-blush">
            HER NAME
          </label>
          <input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className={field}
            placeholder="Hoor"
            style={{ fontSize: 18 }}
          />

          <label className="mb-2 mt-7 block font-serif text-sm tracking-[0.2em] text-rose-blush">
            THE LETTER
          </label>
          <textarea
            value={draft.message}
            onChange={(e) => setDraft({ ...draft, message: e.target.value })}
            className={field}
            rows={12}
            placeholder="To my dearest Hoor,…"
            style={{ fontSize: 17, lineHeight: 1.7 }}
          />
          <p className="mt-2 text-right font-serif text-sm text-ivory/50">
            {draft.message.length} characters
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-serif text-sm tracking-[0.2em] text-rose-blush">
                SIGNATURE
              </label>
              <input
                value={draft.signature}
                onChange={(e) => setDraft({ ...draft, signature: e.target.value })}
                className={field}
                placeholder="Your Name"
                style={{ fontSize: 18 }}
              />
            </div>
            <div>
              <label className="mb-2 block font-serif text-sm tracking-[0.2em] text-rose-blush">
                SIGNATURE CAPTION
              </label>
              <input
                value={draft.signatureCaption}
                onChange={(e) => setDraft({ ...draft, signatureCaption: e.target.value })}
                className={field}
                placeholder="forever & always"
                style={{ fontSize: 18 }}
              />
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              onClick={handleSave}
              disabled={!dirty && !saved}
              className="inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-burgundy/60 px-7 py-3 font-serif text-ivory transition-all hover:border-champagne hover:bg-burgundy disabled:cursor-not-allowed disabled:opacity-40"
              style={{ fontSize: 16 }}
            >
              {saved ? <Check size={17} /> : <Save size={17} />}
              {saved ? "Saved with love" : "Save letter"}
            </button>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-6 py-3 font-serif text-ivory/75 transition-colors hover:border-ivory/50 hover:text-ivory"
              style={{ fontSize: 16 }}
            >
              <RotateCcw size={16} /> Restore the original letter
            </button>
          </div>

          <p className="mt-6 flex items-start gap-2 font-serif text-sm italic text-ivory/55">
            <Heart size={14} className="mt-0.5 shrink-0 text-rose-dusty" fill="currentColor" />
            Saved in this browser (localStorage). To make your words permanent
            for every visitor, paste the same text into{" "}
            <code className="not-italic text-champagne-light">lib/letterConfig.ts</code>{" "}
            in the project.
          </p>
        </div>
      </div>
    </main>
  );
}
