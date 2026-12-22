"use client";

import { motion } from "framer-motion";
import { RotateCcw, Heart } from "lucide-react";
import { useMemo } from "react";

const HEART_COLORS = ["#f4c9d3", "#e6a7b4", "#b76e79", "#e8cf9a", "#f9dde3"];

function HeartField() {
  const hearts = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 8 + Math.random() * 16,
      delay: Math.random() * 6,
      duration: 7 + Math.random() * 7,
      color: HEART_COLORS[i % HEART_COLORS.length],
      drift: (Math.random() - 0.5) * 40,
    }));
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart-shape animate-floatUp absolute"
          style={{
            left: `${h.left}%`,
            bottom: "-30px",
            width: h.size,
            height: h.size,
            background: h.color,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            opacity: 0.85,
            filter: "drop-shadow(0 0 6px rgba(244,201,211,0.4))",
          }}
        />
      ))}
    </div>
  );
}

export default function Scene4Surprise({
  name,
  onReplay,
}: {
  name: string;
  onReplay: () => void;
}) {
  return (
    <section
      id="finale"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* warm glowing lights */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 45%, rgba(216,180,106,0.18), transparent 70%)",
        }}
      />
      <div
        className="animate-glowPulse pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(183,110,121,0.16), transparent 65%)",
          filter: "blur(10px)",
        }}
      />

      <HeartField />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mb-5 flex items-center gap-2 font-serif italic text-rose-blush"
          style={{ fontSize: "clamp(13px, 3vw, 18px)", letterSpacing: "0.2em" }}
        >
          <Heart size={14} className="text-champagne-light" fill="currentColor" />
          With all my love
          <Heart size={14} className="text-champagne-light" fill="currentColor" />
        </motion.div>

        <h2
          className="gold-text font-script leading-[0.95]"
          style={{ fontSize: "clamp(46px, 12vw, 132px)" }}
        >
          Keep Blooming,
        </h2>
        <h2
          className="font-script text-rose-blush"
          style={{
            fontSize: "clamp(46px, 12vw, 132px)",
            lineHeight: 1,
            textShadow: "0 6px 30px rgba(244,201,211,0.3)",
          }}
        >
          {name} <span className="text-champagne-light">♡</span>
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-8 max-w-md font-serif text-ivory/80"
          style={{ fontSize: "clamp(15px, 3.6vw, 20px)", lineHeight: 1.6 }}
        >
          May every season ahead be as lovely as you are. This little film was
          made with all my heart — just for you.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.3, duration: 0.8 }}
          onClick={onReplay}
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-champagne/40 bg-burgundy/30 px-7 py-3.5 font-serif text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:bg-burgundy/50"
          style={{ fontSize: "clamp(14px, 3.4vw, 18px)", letterSpacing: "0.04em" }}
        >
          <RotateCcw size={16} className="transition-transform group-hover:-rotate-180" />
          Read your letter again
        </motion.button>
      </motion.div>
    </section>
  );
}
