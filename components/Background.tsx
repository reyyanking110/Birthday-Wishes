"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Fixed, full-viewport romantic backdrop:
 * a deep burgundy → near-black radial wash with several soft, slowly pulsing
 * champagne-gold "bokeh" lights. Sits behind the petal canvas and all content.
 */
export default function Background() {
  const reduced = useReducedMotion();

  const lights = [
    { top: "12%", left: "8%", size: 320, color: "rgba(216,180,106,0.20)", delay: 0 },
    { top: "62%", left: "78%", size: 420, color: "rgba(183,110,121,0.18)", delay: 1.5 },
    { top: "78%", left: "14%", size: 260, color: "rgba(232,207,154,0.16)", delay: 3 },
    { top: "26%", left: "68%", size: 300, color: "rgba(140,28,43,0.22)", delay: 2 },
    { top: "44%", left: "44%", size: 520, color: "rgba(110,20,35,0.20)", delay: 4 },
  ];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20"
      style={{
        background:
          "radial-gradient(120% 120% at 50% 0%, #3a0a14 0%, #250812 38%, #160510 70%, #0d0309 100%)",
      }}
    >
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
