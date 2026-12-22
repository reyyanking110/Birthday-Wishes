"use client";

import { useEffect, useRef } from "react";

/**
 * Continuous, realistic rose-petal particle field rendered on a single <canvas>.
 *
 * Performance choices:
 *  - Petals are pre-rendered once into small offscreen sprite canvases, then
 *    blitted with drawImage (cheap) instead of re-tracing bezier paths each
 *    frame.
 *  - Particle count scales down on small screens / high-DPI to protect FPS.
 *  - The loop pauses when the tab is hidden.
 *  - prefers-reduced-motion renders a single calm, static field (no motion).
 */

type Petal = {
  x: number;
  y: number;
  z: number; // depth 0 (far) .. 1 (near camera)
  size: number;
  rot: number;
  rotSpeed: number;
  vx: number;
  vy: number;
  swayAmp: number;
  swayPhase: number;
  swaySpeed: number;
  flutterPhase: number;
  flutterSpeed: number;
  sprite: number;
  alpha: number;
};

const PALETTE = [
  "#9c2a3b", // deep burgundy-red
  "#b76e79", // dusty rose
  "#e6a7b4", // blush
  "#e8cf9a", // champagne gold
  "#cf8a93", // soft rose
];

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function lighten(hex: string, amount: number) {
  const { r, g, b } = hexToRgb(hex);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

/** Draw one rose petal (pointed tip with a soft cleft) into a sprite canvas. */
function makePetalSprite(color: string, size: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const cx = size / 2;

  // Shadow / soft body
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.94);
  ctx.bezierCurveTo(
    size * 0.04,
    size * 0.56,
    size * 0.16,
    size * 0.06,
    cx,
    size * 0.05
  );
  // tiny cleft at the tip
  ctx.lineTo(cx + size * 0.07, size * 0.14);
  ctx.bezierCurveTo(
    size * 0.84,
    size * 0.06,
    size * 0.96,
    size * 0.56,
    cx,
    size * 0.94
  );
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, lighten(color, 0.45));
  grad.addColorStop(0.5, lighten(color, 0.12));
  grad.addColorStop(1, color);
  ctx.fillStyle = grad;
  ctx.fill();

  // subtle center vein
  ctx.strokeStyle = "rgba(90, 20, 30, 0.18)";
  ctx.lineWidth = Math.max(1, size * 0.02);
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.9);
  ctx.quadraticCurveTo(cx + size * 0.04, size * 0.5, cx, size * 0.12);
  ctx.stroke();

  // glossy highlight near the tip
  const hl = ctx.createRadialGradient(
    cx,
    size * 0.32,
    0,
    cx,
    size * 0.32,
    size * 0.28
  );
  hl.addColorStop(0, "rgba(255,255,255,0.5)");
  hl.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = hl;
  ctx.beginPath();
  ctx.ellipse(cx, size * 0.32, size * 0.16, size * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  return c;
}

export default function RosePetalsCanvas({
  className = "",
  density = 1,
  colors = PALETTE,
}: {
  className?: string;
  density?: number;
  colors?: string[];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let sprites: HTMLCanvasElement[] = [];
    let petals: Petal[] = [];
    let raf = 0;
    let last = performance.now();

    const SPRITE_BASE = 64;

    function buildSprites() {
      sprites = (colors.length ? colors : PALETTE).map((c) => makePetalSprite(c, SPRITE_BASE));
    }

    function targetCount() {
      const area = width * height;
      let n = Math.round((area / 17000) * density);
      if (width < 640) n = Math.round(n * 0.8);
      else if (width < 1024) n = Math.round(n * 0.9);
      return Math.max(16, Math.min(90, n));
    }

    function spawn(initial: boolean): Petal {
      const z = Math.random();
      const sprite = Math.floor(Math.random() * sprites.length);
      const baseSize = 16 + Math.random() * 22; // sprite display size in px
      const size = baseSize * (0.45 + z * 0.85);
      const alpha = 0.35 + z * 0.6;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -size - Math.random() * height * 0.3,
        z,
        size,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02 * (0.5 + z),
        vx: -(0.15 + Math.random() * 0.55) * (0.5 + z), // gentle leftward drift
        vy: (0.35 + Math.random() * 0.85) * (0.45 + z), // downward fall
        swayAmp: 12 + Math.random() * 30,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.004 + Math.random() * 0.012,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.02 + Math.random() * 0.05,
        sprite,
        alpha,
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = targetCount();
      if (petals.length === 0) {
        buildSprites();
        petals = Array.from({ length: target }, () => spawn(true));
      } else if (petals.length < target) {
        while (petals.length < target) petals.push(spawn(true));
      } else if (petals.length > target) {
        petals.length = target;
      }
    }

    function drawPetal(p: Petal) {
      const s = p.size;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      // Petal flutter: the sprite periodically turns edge-on and back,
      // like a real petal tumbling through air. A touch of velocity
      // stretch reads as gentle motion blur at speed.
      const flutter = 0.3 + 0.7 * Math.abs(Math.sin(p.flutterPhase));
      const stretch = 1 + Math.min(0.3, p.vy * 0.1);
      ctx.scale(flutter, 0.62 * stretch);
      ctx.drawImage(sprites[p.sprite], -s / 2, -s / 2, s, s);
      ctx.restore();
    }

    function frame(now: number) {
      const dt = Math.min(2.5, (now - last) / 16.667);
      last = now;
      ctx.clearRect(0, 0, width, height);

      // Layered-sine wind: slow gusts breathe through the field so no two
      // seconds of drift ever follow the same path.
      const t = now * 0.001;
      const windX = Math.sin(t * 0.21) * 0.22 + Math.sin(t * 0.073 + 1.7) * 0.34;
      const windY = Math.sin(t * 0.11 + 0.6) * 0.07;
      for (const p of petals) {
        p.flutterPhase += p.flutterSpeed * dt;
        p.y += (p.vy + windY * (0.3 + p.z)) * dt;
        p.swayPhase += p.swaySpeed * dt;
        p.x += (p.vx + windX * (0.35 + p.z) + Math.sin(p.swayPhase) * (p.swayAmp * 0.02)) * dt;
        p.rot += p.rotSpeed * dt;

        // recycle seamlessly when off-screen
        if (p.y - p.size > height || p.x + p.size < -20) {
          Object.assign(p, spawn(false));
        }
        drawPetal(p);
      }
      raf = requestAnimationFrame(frame);
    }

    function drawStatic() {
      // Reduced-motion: a single calm field, no movement.
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) drawPetal(p);
    }

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onResize = () => {
      resize();
      if (reduced) drawStatic();
    };

    resize();
    if (reduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(frame);
    }
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, colors]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
