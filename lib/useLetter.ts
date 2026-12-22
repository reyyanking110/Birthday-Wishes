"use client";

import { useEffect, useState } from "react";
import { defaultLetter, LETTER_STORAGE_KEY, LetterConfig } from "./letterConfig";

/**
 * Reads the birthday letter configuration.
 *
 * Priority:
 *   1. A value saved by the owner in the /admin editor (localStorage)
 *   2. The defaults exported from lib/letterConfig.ts
 *
 * Returns the config plus helpers to update / reset it. The animation must
 * write the EXACT text provided here.
 */
export function useLetter(): {
  letter: LetterConfig;
  ready: boolean;
  saveLetter: (next: LetterConfig) => void;
  resetLetter: () => void;
} {
  const [letter, setLetter] = useState<LetterConfig>(defaultLetter);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LETTER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LetterConfig>;
        setLetter({ ...defaultLetter, ...parsed });
      }
    } catch {
      /* ignore malformed storage */
    }
    setReady(true);

    // stay in sync if the owner edits the letter in another tab (/admin)
    const onStorage = (e: StorageEvent) => {
      if (e.key !== LETTER_STORAGE_KEY) return;
      try {
        if (!e.newValue) {
          setLetter(defaultLetter);
          return;
        }
        setLetter({
          ...defaultLetter,
          ...(JSON.parse(e.newValue) as Partial<LetterConfig>),
        });
      } catch {
        /* ignore malformed storage */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveLetter = (next: LetterConfig) => {
    setLetter(next);
    try {
      window.localStorage.setItem(LETTER_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable; in-memory update still works */
    }
  };

  const resetLetter = () => {
    setLetter(defaultLetter);
    try {
      window.localStorage.removeItem(LETTER_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  return { letter, ready, saveLetter, resetLetter };
}

/** Non-reactive accessor for use outside React (e.g. one-shot reads). */
export function readStoredLetter(): LetterConfig {
  if (typeof window === "undefined") return defaultLetter;
  try {
    const raw = window.localStorage.getItem(LETTER_STORAGE_KEY);
    if (raw) return { ...defaultLetter, ...(JSON.parse(raw) as Partial<LetterConfig>) };
  } catch {
    /* ignore */
  }
  return defaultLetter;
}
