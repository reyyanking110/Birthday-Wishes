"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import HandSvg, { NIB_TIP } from "./HandSvg";

/**
 * The heart of the experience: a hand + fountain pen that visibly moves across
 * the paper while the EXACT message is written out, character by character.
 *
 * How the sync works:
 *  - Every character is rendered as its own <span> and measured (getBoundingClientRect)
 *    relative to the paper so we know the on-screen coordinate of each glyph.
 *  - The hand is a motion element whose position is driven imperatively so the
 *    nib tip lands exactly on the character currently being written.
 *  - Characters are revealed (opacity 0 -> 1) one at a time, in lock-step with
 *    the hand arriving at that glyph. The hand pauses longer at punctuation and
 *    at the start of each new line, just like real writing.
 */

const BASE = 34; // ms per ordinary character
const ENTRY_SPRING = { type: "spring" as const, stiffness: 240, damping: 30, mass: 0.7 };
const WRITE_SPRING = { type: "spring" as const, stiffness: 460, damping: 36, mass: 0.5 };

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

export default function HandWriting({
  text,
  signature = "",
  signatureCaption = "",
  onComplete,
}: {
  text: string;
  signature?: string;
  signatureCaption?: string;
  onComplete?: () => void;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sigRef = useRef<HTMLDivElement | null>(null);
  const charEls = useRef<(HTMLSpanElement | null)[]>([]);
  const positions = useRef<{ x: number; y: number; h: number }[]>([]);
  const prevWritten = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const started = useRef(false);
  const handSizeRef = useRef(160);
  const readyRef = useRef(false);
  const lastTarget = useRef<{ x: number; y: number } | null>(null);

  const [handSize, setHandSize] = useState(160);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const op = useMotionValue(0);
  const rot = useMotionValue(6);

  const lines = text.split("\n");
  const lineStart = (() => {
    const arr: number[] = [];
    let gi = 0;
    for (const l of lines) {
      arr.push(gi);
      gi += l.length;
    }
    return arr;
  })();
  const flat = lines.join("");
  const total = flat.length;

  // ---- measurement -------------------------------------------------------
  const measure = () => {
    const stage = stageRef.current;
    const container = containerRef.current;
    if (!stage || !container) return false;
    const sRect = stage.getBoundingClientRect();
    const pos: { x: number; y: number; h: number }[] = [];
    for (let i = 0; i < total; i++) {
      const el = charEls.current[i];
      if (!el) {
        pos.push({ x: 0, y: 0, h: 0 });
        continue;
      }
      const r = el.getBoundingClientRect();
      pos.push({
        x: r.left - sRect.left,
        y: r.top - sRect.top + r.height * 0.72, // pen rests on the baseline
        h: r.height,
      });
    }
    positions.current = pos;
    return pos.some((p) => p.h > 0);
  };

  const revealUpTo = (i: number) => {
    for (let k = prevWritten.current; k <= i; k++) {
      const el = charEls.current[k];
      if (el) el.classList.add("written");
    }
    prevWritten.current = i + 1;
  };

  const runWriting = () => {
    const pos = positions.current;
    if (pos.length < total || !pos.some((p) => p.h > 0)) {
      // measurement failed — just show everything
      revealUpTo(total - 1);
      onComplete?.();
      return;
    }

    const hs = handSizeRef.current;
    const tipX = (NIB_TIP.x / NIB_TIP.vb) * hs;
    const tipY = (NIB_TIP.y / NIB_TIP.vb) * hs;

    const moveHand = (px: number, py: number) => {
      animate(x, px - tipX, WRITE_SPRING);
      animate(y, py - tipY, WRITE_SPRING);
      // The wrist leans into the direction of travel, like real handwriting.
      const dx = lastTarget.current ? px - lastTarget.current.x : 0;
      animate(rot, clamp(dx * 0.045, -8, 8), WRITE_SPRING);
      lastTarget.current = { x: px, y: py };
    };

    // place pen at the very first glyph
    moveHand(pos[0].x, pos[0].y);

    const writeStep = (i: number) => {
      if (i >= total) {
        // letter complete → hand slowly withdraws, signature appears
        const stage = stageRef.current!;
        animate(op, 0, { duration: 0.9 });
        animate(rot, 16, { duration: 1.0, ...ENTRY_SPRING });
        animate(x, stage.clientWidth * 0.6, { duration: 1.0, ...ENTRY_SPRING });
        animate(y, stage.clientHeight + hs * 0.4, { duration: 1.0, ...ENTRY_SPRING });
        if (sigRef.current) {
          animate(sigRef.current, { opacity: 1, y: 0 }, { duration: 1.1, delay: 0.5 });
        }
        timer.current = setTimeout(() => onComplete?.(), 1500);
        return;
      }

      revealUpTo(i);
      // Lead the pen one glyph ahead: it is already travelling onto the next
      // character while this one is being drawn, so ink never appears ahead
      // of the nib.
      const target = i + 1 < total ? pos[i + 1] : pos[i];
      moveHand(target.x, target.y);

      const ch = flat[i];
      let delay = BASE;
      if (ch === " ") delay = BASE * 0.55;
      else if (".;:".includes(ch)) delay = BASE * 3.2;
      else if ("!?".includes(ch)) delay = BASE * 4.6;

      // extra pause when dropping to a new line
      if (i > 0) {
        const prev = pos[i - 1];
        const cur = pos[i];
        if (prev && cur && cur.y - prev.y > 12) delay += BASE * 7;
      }

      timer.current = setTimeout(() => writeStep(i + 1), delay);
    };

    timer.current = setTimeout(() => writeStep(0), 500);
  };

  // ---- start (after fonts + layout are stable) ---------------------------
  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stage = stageRef.current;
    if (stage) {
      const w = stage.clientWidth || 360;
      const hs = clamp(w * 0.4, 110, 210);
      handSizeRef.current = hs;
      setHandSize(hs);
    }

    const begin = () => {
      const measured = measure();
      readyRef.current = true;
      if (!measured) {
        revealUpTo(total - 1);
        if (sigRef.current) animate(sigRef.current, { opacity: 1, y: 0 }, { duration: 0.6 });
        onComplete?.();
        return;
      }

      const hsNow = handSizeRef.current;
      const tipX = (NIB_TIP.x / NIB_TIP.vb) * hsNow;
      const tipY = (NIB_TIP.y / NIB_TIP.vb) * hsNow;
      const stageEl = stageRef.current!;
      const start = positions.current[0];

      if (reduced) {
        revealUpTo(total - 1);
        op.set(0);
        if (sigRef.current) animate(sigRef.current, { opacity: 1, y: 0 }, { duration: 0.6 });
        timer.current = setTimeout(() => onComplete?.(), 700);
        return;
      }

      // hand enters from the bottom-right corner, then settles on the paper
      x.set(stageEl.clientWidth * 0.62);
      y.set(stageEl.clientHeight + hsNow * 0.2);
      op.set(0);
      timer.current = setTimeout(() => {
        animate(op, 1, { duration: 0.4 });
        animate(rot, 2, ENTRY_SPRING);
        animate(x, start.x - tipX, ENTRY_SPRING);
        animate(y, start.y - tipY, ENTRY_SPRING);
        timer.current = setTimeout(runWriting, 1050);
      }, 250);
    };

    let cancelled = false;
    const fontsP: Promise<unknown> =
      typeof document !== "undefined" && (document as any).fonts?.ready
        ? (document as any).fonts.ready
        : Promise.resolve();
    fontsP.then(() => {
      if (cancelled) return;
      // Double rAF: give the paper's unfold transform a beat to fully settle
      // before measuring glyph positions, so nib alignment is exact.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!cancelled) begin();
        })
      );
    });

    // Re-measure on resize without restarting the animation, and keep the
    // hand snapped to the glyph currently being written.
    const ro = new ResizeObserver(() => {
      if (!readyRef.current) return;
      const st = stageRef.current;
      if (!st) return;
      const hs = clamp((st.clientWidth || 360) * 0.4, 110, 210);
      handSizeRef.current = hs;
      setHandSize(hs);
      if (!measure()) return;
      const p = positions.current[Math.min(prevWritten.current, total - 1)];
      if (p) {
        x.set(p.x - (NIB_TIP.x / NIB_TIP.vb) * hs);
        y.set(p.y - (NIB_TIP.y / NIB_TIP.vb) * hs);
        rot.set(0);
        lastTarget.current = { x: p.x, y: p.y };
      }
    });
    if (stage) ro.observe(stage);

    return () => {
      cancelled = true;
      if (timer.current) clearTimeout(timer.current);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={stageRef} className="relative w-full" style={{ minHeight: "60vh" }}>
      {/* The paper */}
      <div
        className="paper-texture relative rounded-[14px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] ring-1 ring-champagne/20"
        style={{ padding: "clamp(22px, 5vw, 46px)" }}
      >
        {/* faint letterhead rule */}
        <div className="mb-3 h-px w-full bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />
        <div
          ref={containerRef}
          className="font-script leading-[1.75] text-ink"
          style={{
            fontSize: "clamp(19px, 4.4vw, 29px)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {lines.map((line, li) => (
            <div key={li} style={{ minHeight: "1.2em" }}>
              {line.length === 0 ? (
                <span>&nbsp;</span>
              ) : (
                Array.from(line).map((ch, ci) => {
                  const idx = lineStart[li] + ci;
                  return (
                    <span
                      key={ci}
                      ref={(el) => {
                        charEls.current[idx] = el;
                      }}
                      className="letter-char"
                    >
                      {ch === " " ? " " : ch}
                    </span>
                  );
                })
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />
      </div>

      {/* Handwritten signature (revealed at the end) */}
      <div
        ref={sigRef}
        className="pointer-events-none absolute bottom-[6%] right-[8%] text-right"
        style={{ opacity: 0, transform: "translateY(10px)" }}
      >
        {signature ? (
          <div
            className="font-signature text-burgundy-rich"
            style={{ fontSize: "clamp(26px, 7vw, 46px)", lineHeight: 1 }}
          >
            {signature}
          </div>
        ) : null}
        {signatureCaption ? (
          <div className="mt-1 font-serif italic text-ink-soft" style={{ fontSize: "clamp(12px, 3vw, 16px)" }}>
            {signatureCaption}
          </div>
        ) : null}
      </div>

      {/* The moving hand + pen */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 z-40"
        style={{ x, y, rotate: rot, opacity: op, width: handSize, height: handSize }}
      >
        <HandSvg />
      </motion.div>
    </div>
  );
}
