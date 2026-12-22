<p align="center">
  <img src="assets/readme-hero.svg" alt="Happy Birthday, Hoor — an animated banner with falling rose petals" width="100%">
</p>

<p align="center">
  <em>A cinematic, interactive birthday film — falling petals, a wax-sealed letter,<br>
  and a hand that writes every word, just for <strong>Hoor</strong>.</em>
</p>

<p align="center">
  <a href="https://hoor-birthday-surprise.vercel.app"><img src="https://img.shields.io/badge/Watch_the_Film-Live_Demo-8c1c2b?style=for-the-badge&logoColor=white" alt="Live Demo"></a>
  <a href="https://hoor-birthday-surprise.vercel.app"><img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deployed on Vercel"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion">
  <img src="https://img.shields.io/badge/Canvas_Petals-60fps-b76e79?style=for-the-badge&logo=html5&logoColor=white" alt="Canvas petals at 60fps">
</p>

<p align="center">
  <img src="assets/readme-features.svg" alt="Highlights — living rose petals, a 3D letter, written by hand, soundtrack" width="100%">
</p>

---

## The Film

| Act | Scene | What unfolds |
| :---: | --- | --- |
| **I** | The Arrival | A cinematic landing — *Happy Birthday, Hoor ♡* in shimmering gold — while realistic rose petals drift across the whole screen, near and far, forever. |
| **II** | The Letter | A wax-sealed ivory envelope opens in 3D, the sheet slides out and unfolds, then a hand holding a fountain pen glides in from the corner. |
| **III** | The Writing | The hand writes the entire message character by character, the nib landing on each glyph in perfect sync — pausing at punctuation, resting at line breaks. |
| **IV** | The Bloom | The hand withdraws, a handwritten signature settles, and the film closes on *“Keep Blooming, Hoor ♡”* amid floating hearts and warm light — with a replay encore. |

## Under the Hood

| Layer | Technology | Role |
| --- | --- | --- |
| Framework | **Next.js 14** (App Router) | Static, fast first paint, zero-config Vercel deployment |
| Interface | **React 18 + Tailwind CSS** | Fluid `clamp()` typography, mobile-first from Android to desktop |
| Motion | **Framer Motion** springs + CSS 3D | Envelope flap, paper unfold, and the pen that chases every glyph |
| Petals | **Canvas 2D** sprite blitting | Pre-rendered petal sprites, depth-graded size/speed/opacity, DPR-capped |
| Writing engine | Measured `<span>` glyphs + springs | Real `getBoundingClientRect` positions drive the hand — no fake typing |
| Icons | **Lucide** | Crisp line icons in the UI chrome |
| Music | **Web Audio** (generative fallback) | A soft pad + music-box arpeggio, or your own MP3 — never autoplays |
| Hosting | **Vercel** | Production at [hoor-birthday-surprise.vercel.app](https://hoor-birthday-surprise.vercel.app) |

## Quick Start

```bash
git clone https://github.com/reyyanking110/Birthday-Wishes.git
cd Birthday-Wishes
npm install
npm run dev        # → http://localhost:3000
```

Production build and preview:

```bash
npm run build
npm start
```

## Make It Yours

**The letter** — edit the single source of truth in [`lib/letterConfig.ts`](lib/letterConfig.ts), or use the built-in editor at [`/admin`](https://hoor-birthday-surprise.vercel.app/admin). The animation writes *exactly* the text provided, character by character:

```ts
export const defaultLetter = {
  name: "Hoor",
  message: `To my dearest Hoor, …`,   // ← your words here
  signature: "Your Name",              // ← shown in script at the end
  signatureCaption: "forever & always",
};
```

**The music** — drop any romantic instrumental at `public/music/romantic.mp3` and the player will use it automatically (play/pause + mute, always user-triggered). Without a file, a gentle generative soundtrack plays instead.

## Project Structure

```
app/                  Routes — the film (/) and the letter editor (/admin)
  page.tsx            Director: veil → intro → letter → finale, replay logic
  admin/page.tsx      Owner's editor for name / letter / signature
components/
  RosePetalsCanvas    Perpetual falling-petal field (pre-rendered sprites)
  LoveLetter          Envelope → slide-out → unfold phase machine
  HandWriting         The sync engine: hand + pen follow every glyph
  HandSvg             Illustrated hand & fountain pen (the nib anchor)
  Scene1Intro         "Happy Birthday, Hoor ♡"
  Scene4Surprise      "Keep Blooming, Hoor ♡" finale
  MusicPlayer         Play / pause / mute — never autoplay
  Background          Burgundy wash with pulsing champagne bokeh
lib/
  letterConfig.ts     ✎ The message (single source of truth)
  useLetter.ts        localStorage-aware config hook (multi-tab sync)
public/music/         Drop romantic.mp3 here for a custom soundtrack
assets/               README artwork (animated SVGs)
```

## Deployment

Optimized for **Vercel** out of the box — import the repository, keep the default Next.js framework preset (`npm run build`), and deploy. No environment variables are required. Production is live at **[hoor-birthday-surprise.vercel.app](https://hoor-birthday-surprise.vercel.app)**.

## Craft Details

- **60 fps by design** — transform/opacity-only animation, pre-rendered petal sprites, DPR capped at 2, particle counts scaled to screen size
- **Honest handwriting** — the nib is anchored to a fixed SVG tip point and driven onto each measured glyph; ink never appears ahead of the pen
- **Reduced motion** — `prefers-reduced-motion` calms the petals, envelope, hearts and scrolling
- **No layout shift** — reserved heights and a loading veil keep the film steady
- **No autoplay, ever** — audio starts only from the player's play button

---

<p align="center">
  <img src="assets/readme-heart.svg" alt="heart" width="46">
</p>

<p align="center">
  <em>Made with love for Hoor — every petal, every word.</em><br>
  <a href="#readme">Back to top ↑</a>
</p>
