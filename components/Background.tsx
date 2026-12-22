"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Fixed, full-viewport atmospheric backdrop:
 * a themed radial wash (deep → near-black) with several soft, slowly
 * pulsing lights and one wide, lazily drifting glow for environmental
 * movement. All colors resolve through the active theme's CSS variables.
 * Sits behind the petal canvas and all content.
 */
export default function Background() {
  const reduced = useReducedMotion();

  const lights = [
    { top: "12%", left: "8%", size: 320, color: "rgb(var(--c-champagne) / 0.20)", delay: 0 },
    { top: "62%", left: "78%", size: 420, color: "rgb(var(--c-rose-dusty) / 0.18)", delay: 1.5 },
    { top: "78%", left: "14%", size: 260, color: "rgb(var(--c-champagne-light) / 0.16)", delay: 3 },
    { top: "26%", left: "68%", size: 300, color: "rgb(var(--c-burgundy-rich) / 0.22)", delay: 2 },
    { top: "44%", left: "44%", size: 520, color: "rgb(var(--c-burgundy) / 0.20)", delay: 4 },
  ];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20"
      style={{
        background:
          "radial-gradient(120% 120% at 50% 0%, rgb(var(--c-burgundy) / 0.55) 0%, rgb(var(--c-burgundy-ink)) 42%, rgb(var(--c-burgundy-deep)) 72%, #0d0309 100%)",
      }}
    >
      {/* wide, slow environmental drift */}
      {!reduced && (
        <div
          className="animate-drift absolute"
          style={{
            top: "18%",
            left: "64%",
            width: 560,
            height: 560,
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgb(var(--c-champagne) / 0.10) 0%, transparent 68%)",
            filter: "blur(6px)",
            pointerEvents: "none",
          }}
        />
      )}
      {/* fine vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(100% 80% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      {lights.map((l, i) => (
        <div
          key={i}
          className={reduced ? "" : "animate-glowPulse"}
          style={{
            position: "absolute",
            top: l.top,
            left: l.left,
            width: l.size,
            height: l.size,
            borderRadius: "9999px",
            background: `radial-gradient(circle, ${l.color} 0%, transparent 70%)`,
            filter: "blur(8px)",
            transform: "translate(-50%, -50%)",
            animationDelay: `${l.delay}s`,
            pointerEvents: "none",
          }}
        />
      ))}
    </div>
  );
}
