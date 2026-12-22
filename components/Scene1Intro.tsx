"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export default function Scene1Intro({
  headline = "Happy Birthday",
  name,
  onBegin,
}: {
  headline?: string;
  name: string;
  onBegin: () => void;
}) {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.22, delayChildren: 0.25 } },
  };
  const item = {
    hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as any },
    },
  };

  return (
    <section
      id="intro"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center"
      >
        <motion.div
          variants={item}
          className="mb-6 flex items-center gap-2 font-serif italic text-rose-blush"
          style={{ fontSize: "clamp(14px, 3.4vw, 19px)", letterSpacing: "0.18em" }}
        >
          <Sparkles size={16} className="text-champagne-light" />
          A letter written just for you
          <Sparkles size={16} className="text-champagne-light" />
        </motion.div>

        <motion.h1
          variants={item}
          className="gold-text font-display font-semibold leading-[0.95]"
          style={{ fontSize: "clamp(44px, 11vw, 116px)" }}
        >
          {headline}
        </motion.h1>

        <motion.div variants={item} className="mt-2">
          <span
            className="font-script text-rose-blush"
            style={{
              fontSize: "clamp(60px, 17vw, 170px)",
              lineHeight: 1,
              textShadow: "0 6px 30px rgb(var(--c-rose-blush) / 0.25)",
            }}
          >
            {name} <span className="text-champagne-light">♡</span>
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-8 max-w-md font-serif text-ivory/80"
          style={{ fontSize: "clamp(15px, 3.6vw, 20px)", lineHeight: 1.6 }}
        >
          Tonight, the petals are falling just for you — and a love letter is
          waiting to be written by hand.
        </motion.p>

        <motion.button
          variants={item}
          onClick={onBegin}
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-champagne/40 bg-burgundy/30 px-8 py-4 font-serif text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:bg-burgundy/50"
          style={{ fontSize: "clamp(15px, 3.6vw, 19px)", letterSpacing: "0.04em" }}
        >
          Open your letter
          <ArrowDown
            size={18}
            className="transition-transform group-hover:translate-y-1"
          />
        </motion.button>
      </motion.div>

      {/* gentle drifting glow at the base */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-[50%]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgb(var(--c-champagne) / 0.18), transparent 70%)",
        }}
      />
    </section>
  );
}
