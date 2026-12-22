"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import HandWriting from "./HandWriting";

type Phase = "closed" | "opening" | "reveal" | "writing" | "done";

const paperAnim: Record<Phase, any> = {
  closed: { y: "120%", scale: 0.9, rotateX: 84, opacity: 0 },
  opening: { y: "120%", scale: 0.9, rotateX: 84, opacity: 0 },
  reveal: { y: "0%", scale: 1, rotateX: 0, opacity: 1 },
  writing: { y: "0%", scale: 1, rotateX: 0, opacity: 1 },
  done: { y: "0%", scale: 1, rotateX: 0, opacity: 1 },
};

const flapAnim: Record<Phase, any> = {
  closed: { rotateX: 0, opacity: 1 },
  opening: { rotateX: -176, opacity: 1 },
  reveal: { rotateX: -176, opacity: 0 },
  writing: { rotateX: -176, opacity: 0 },
  done: { rotateX: -176, opacity: 0 },
};

export default function LoveLetter({
  message,
  signature,
  signatureCaption,
  active,
  onComplete,
}: {
  message: string;
  signature: string;
  signatureCaption: string;
  active: boolean;
  onComplete?: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("closed");
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setPhase("writing");
      return;
    }

    setPhase("opening");
    const t1 = setTimeout(() => setPhase("reveal"), 950);
    const t2 = setTimeout(() => setPhase("writing"), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active]);

  const showWriting = phase === "writing" || phase === "done";

  return (
    <div
      className="relative mx-auto"
      style={{
        width: "min(92vw, 540px)",
        perspective: "1500px",
      }}
    >
      {/* ---- Envelope base (sits behind the paper) ---- */}
      <div
        className="absolute left-0 bottom-0 w-full overflow-visible"
        style={{ height: "clamp(170px, 40vw, 250px)", zIndex: 10 }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-ivory-warm to-ivory-deep shadow-[0_24px_60px_-18px_rgba(0,0,0,0.7)] ring-1 ring-champagne/30" />
        {/* soft inner fold lines */}
        <div
          className="absolute inset-0 rounded-2xl opacity-40"
          style={{
            background:
              "linear-gradient(135deg, transparent 47%, rgb(var(--c-burgundy) / 0.18) 49%, transparent 51%), linear-gradient(45deg, transparent 47%, rgb(var(--c-burgundy) / 0.18) 49%, transparent 51%)",
          }}
        />
        {/* shadow inside the envelope mouth — sells the depth when open */}
        <div
          className="absolute inset-x-0 top-0 h-[42%] rounded-t-2xl"
          style={{
            background:
              "linear-gradient(180deg, rgb(var(--c-burgundy-ink) / 0.22), transparent)",
          }}
        />
        {/* the rotating flap (with wax seal at its tip) */}
        <motion.div
          className="absolute left-0 top-0 w-full"
          style={{
            height: "56%",
            transformOrigin: "top center",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background:
              "linear-gradient(180deg, rgb(var(--c-ivory-warm)) 0%, rgb(var(--c-ivory-deep)) 72%, rgb(var(--c-ivory-deep) / 0.85) 100%)",
            boxShadow: "inset 0 -6px 14px rgb(var(--c-burgundy) / 0.12)",
            zIndex: 6,
          }}
          animate={flapAnim[phase]}
          transition={{ duration: 0.95, ease: "easeInOut" }}
        >
          {/* wax seal at the flap tip */}
          <div
            className="absolute left-1/2 top-[88%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, rgb(var(--c-burgundy-rich) / 0.95), rgb(var(--c-burgundy)) 72%)",
              boxShadow: "0 3px 8px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.3)",
            }}
          >
            <span className="font-script text-ivory" style={{ fontSize: 16, lineHeight: 1 }}>
              ♡
            </span>
          </div>
        </motion.div>
      </div>

      {/* ---- The letter paper (slides out & unfolds) ---- */}
      <motion.div
        className="relative"
        style={{ transformStyle: "preserve-3d", zIndex: 30 }}
        animate={paperAnim[phase]}
        transition={{ type: "spring", stiffness: 70, damping: 20, mass: 1 }}
      >
        {showWriting ? (
          <HandWriting
            text={message}
            signature={signature}
            signatureCaption={signatureCaption}
            onComplete={() => {
              setPhase("done");
              onComplete?.();
            }}
          />
        ) : (
          // placeholder keeps layout height stable before the paper is revealed
          <div style={{ minHeight: "62vh" }} />
        )}
      </motion.div>
    </div>
  );
}
