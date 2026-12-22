<p align="center">
  <img src="assets/readme-hero.svg" alt="Birthday Wishes — a cinematic banner with falling petals and a wax-sealed letter" width="100%">
</p>

<p align="center">
  <em>A cinematic birthday film — falling petals, a wax-sealed letter,<br>
  and a hand that writes <strong>your</strong> words, for <strong>someone you love</strong>.</em>
</p>

<p align="center">
  <a href="https://hoor-birthday-surprise.vercel.app"><img src="https://img.shields.io/badge/Watch_the_Demo-Live-8c1c2b?style=for-the-badge&logoColor=white" alt="Live Demo"></a>
  <a href="https://hoor-birthday-surprise.vercel.app/create"><img src="https://img.shields.io/badge/Create_Yours-Start_Here-d8b46a?style=for-the-badge&logoColor=1a050c" alt="Create Your Surprise"></a>
  <a href="https://vercel.com"><img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deployed on Vercel"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion">
  <img src="https://img.shields.io/badge/Short_Links-/b/ayesha-b76e79?style=for-the-badge&logoColor=white" alt="Short personal links like /b/ayesha">
</p>

<p align="center">
  <img src="assets/readme-features.svg" alt="Highlights — living petals, a letter in 3D, written by hand, shared with a link" width="100%">
</p>

---

## A Birthday Film, Made Personal

**Birthday Wishes** turns a birthday message into a short cinematic film: petals
drift through warm champagne light, a wax-sealed envelope opens in 3D, and a hand
holding a fountain pen writes your letter character by character — then the film
closes with your signature and a bloom of hearts.

Anyone can make one. No account needed: you customize the experience in the
studio, and the surprise is shared with a short, personal link —
`/b/ayesha` — that anyone can open on any device.

## Live Demo

| Experience | Open it |
| --- | --- |
| Landing page | [hoor-birthday-surprise.vercel.app](https://hoor-birthday-surprise.vercel.app) |
| Creation studio | [/create](https://hoor-birthday-surprise.vercel.app/create) |
| Demo film (default theme & letter) | [/s](https://hoor-birthday-surprise.vercel.app/s) |
| Personal link example | [/b/ayesha](https://hoor-birthday-surprise.vercel.app/b/ayesha) — the form every generated link takes |
| Old editor bookmark | [/admin](https://hoor-birthday-surprise.vercel.app/admin) — forwards to `/create` |

## How It Works

1. **Create** — open **Create Your Surprise** from the landing page.
2. **Customize** — enter the birthday person's name, your headline, your letter,
   your closing line, your signature and its caption.
3. **Pick a theme** — five coordinated looks, applied live to the letter,
   envelope, typography, petals and background.
4. **Preview** — watch the film with your words before you share it.
5. **Generate & share** — the studio saves your surprise under a short link
   built from their name (`/b/ayesha`). Copy it (or use the native share
   sheet). The receiver simply opens the link — no login, nothing to install.

## The Film

| Act | Scene | What unfolds |
| :---: | --- | --- |
| **I** | The Arrival | Your headline and their name appear in shimmering gold while realistic petals drift across the full screen — near and far, forever. |
| **II** | The Letter | A wax-sealed envelope opens in 3D; the sheet slides out, unfolds with a soft spring settle, and a hand with a fountain pen glides in. |
| **III** | The Writing | The hand writes your entire message character by character — the nib lands on each real glyph, pausing at punctuation and resting at line breaks. |
| **IV** | The Bloom | The hand withdraws, your handwritten signature settles in, and the film closes on your closing line amid floating hearts and warm light — with a replay encore. |

## Five Themes

<p align="center">
  <img src="assets/readme-themes.svg" alt="Five themes — Romantic Burgundy, Champagne Elegance, Midnight Celebration, Soft Pastel, Minimal Ivory" width="100%">
</p>

| Theme | Character |
| --- | --- |
| **Romantic Burgundy** | Deep wine, dusty rose & champagne gold — the original film. |
| **Champagne Elegance** | Warm bronze and gilded cream, for a golden-hour glow. |
| **Midnight Celebration** | Deep starlit navy with cool silver light. |
| **Soft Pastel** | Gentle blush and mauve, dreamy and light. |
| **Minimal Ivory** | Quiet ivory paper tones with a fine gold rule. |

Every theme re-skins the whole experience through CSS custom properties — letter
paper, envelope, wax seal, typography, petals, bokeh and vignette all adapt together.

## Highlights

- **Living petals** — a Canvas 2D field with pre-rendered sprites, depth-graded
  size/speed/opacity, individual flutter, layered wind gusts and velocity stretch.
- **A letter in 3D** — flap, slide-out and unfold phases with realistic shadows,
  spring physics and a wax-sealed heart.
- **Honest handwriting** — real measured glyph positions drive the pen; ink never
  appears ahead of the nib. Natural pauses at punctuation and line breaks, and a
  subtle wrist lean as the hand changes direction.
- **Your soundtrack** — drop in an MP3 or use the gentle generative Web-Audio pad.
  Audio never autoplays; it only starts from the player's play button.
- **Drafts that keep up** — the studio autosaves to `localStorage`, so a refresh
  or accidental navigation never loses your words (with graceful migration when
  an older draft format is found).
- **A short link with their name in it** — generated URLs look like
  `/b/ayesha`: the recipient's name slugified (spaces, capitals, accents and
  special characters handled safely), with a short numeric suffix when a name
  is already taken (`/b/ayesha-2`). The configuration is stored server-side
  under that slug, so the link works on any device — and no encoded JSON ever
  appears in the URL. Export/import as JSON still works too.
- **Accessible & calm** — labeled controls, keyboard-friendly theme picker,
  visible focus, and `prefers-reduced-motion` support that settles the film into
  its final frame instantly.
- **Fast on any phone** — transform/opacity-only motion, DPR capped, particle
  counts scaled to screen size, and fonts loaded in the visitor's browser.

## Customization

Everything flows through one typed config (`lib/birthdayConfig.ts`):

```ts
export interface BirthdayConfig {
  v: 1;
  name: string;              // Birthday person's name
  headline: string;          // Big greeting on the intro screen
  message: string;           // The letter, written by hand
  closing: string;           // Farewell line in the finale
  signature: string;         // Handwritten signature
  signatureCaption: string;  // Small caption under the signature
  theme: ThemeId;            // "romantic" | "champagne" | "midnight" | "pastel" | "ivory"
}
```

**Shareable links** are short slug URLs — `/b/<recipient-name>` (for example
`/b/ayesha`). The name is slugified client- and server-side: lowercased,
accents folded (`José → jose`), apostrophes dropped (`O'Neil → oneil`), any
other characters collapsed to hyphens, and long names capped at a word
boundary. When a slug is taken, a short suffix is appended (`/b/ayesha-2`).
The full configuration is stored in Supabase (`birthday_surprises` table,
keyed by slug; see `supabase/birthday_surprises.sql`) and resolved when the
link opens — so the surprise works on other devices while the URL stays
clean and readable. (Pre-slug `/s#c=…` hash links still work for backward
compatibility.) Field limits keep letters sane (name ≤ 40,
headline ≤ 48, message ≤ 4 000, closing ≤ 48, signature ≤ 60, caption ≤ 80
characters).

**Import / export** — download your design as JSON from the studio, or paste /
upload a JSON file later to restore it exactly.

**The music** — drop any romantic instrumental at `public/music/romantic.mp3`
and the player uses it automatically. Without a file, a soft generative
soundtrack plays instead.

## Under the Hood

| Layer | Technology | Role |
| --- | --- | --- |
| Framework | **Next.js 14** (App Router) | Static pages, fast first paint, zero-config Vercel deployment |
| Interface | **React 18 + Tailwind CSS** | Fluid `clamp()` typography, mobile-first from small phones to desktop |
| Motion | **Framer Motion** springs + CSS 3D + Canvas | Envelope flap, paper unfold, the pen, and the petal field |
| Petals | **Canvas 2D** sprite blitting | Pre-rendered petal sprites with depth, flutter and wind |
| Writing engine | Measured `<span>` glyphs + springs | Real glyph positions drive the hand — no fake typing |
| Icons | **Lucide** | Crisp line icons in the UI chrome |
| Music | **Web Audio** (generative fallback) | Pad + music-box arpeggio, or your own MP3 — never autoplays |
| Sharing | **Slug links + Supabase storage** | `/b/ayesha` URLs; the config is stored by slug — no account needed |
| Hosting | **Vercel** | Production at [hoor-birthday-surprise.vercel.app](https://hoor-birthday-surprise.vercel.app) |

## Animation Technology

- **Petals** — each petal carries its own flutter phase, rotation, drift and depth;
  layered sine wind gusts bend the whole field, and near petals stretch slightly
  with velocity. Reduced-motion settles them to a calm, sparse drift.
- **Envelope** — a phase machine (`closed → opening → reveal → writing → done`)
  built on CSS 3D transforms and Framer Motion springs: the flap rotates open,
  the sheet slides out under a soft mouth shadow, then unfolds and settles before
  the writing begins.
- **Handwriting** — every glyph is measured in the rendered letter; the pen's nib
  anchor is driven onto each character in order, easing between strokes, leaning
  with direction of travel, and pausing naturally at punctuation and line breaks.
- **Atmosphere** — theme-driven washes, a vignette, and slowly drifting champagne
  bokeh give the film its cinematic depth without heavy glow effects.

## Project Structure

```
app/
  page.tsx            Public landing — hero, how it works, themes, CTA
  create/page.tsx     Creation studio — customize, preview, generate & share
  s/page.tsx          Legacy/demo film — reads #c= hash config (older links)
  b/[slug]/page.tsx   Short-link film — resolves /b/<name> from storage
  api/surprises/      Create/resolve slug links (POST, GET)
  admin/page.tsx      Legacy editor route — redirects to /create
components/
  Background          Theme-aware atmospheric wash, bokeh & vignette
  RosePetalsCanvas    Perpetual falling-petal field (theme palettes)
  LoveLetter          Envelope → slide-out → unfold → writing phases
  HandWriting         The sync engine: hand + pen follow every glyph
  HandSvg             Illustrated hand & fountain pen (the nib anchor)
  Scene1Intro         Headline + name arrival
  Scene4Surprise      Finale with closing line and hearts
  MusicPlayer         Play / pause / mute — never autoplay
  ScrollHint          Bottom scroll cue between scenes
lib/
  themes.ts           Five themes as CSS-variable sets + petal palettes
  birthdayConfig.ts   BirthdayConfig interface, defaults, sanitizing, limits
  slug.ts             Recipient name → clean URL slug (+ duplicate suffixes)
  surprisesServer.ts  Server-side Supabase storage keyed by slug
  share.ts            Legacy hash codec, drafts, JSON import/export
public/music/         Drop romantic.mp3 here for a custom soundtrack
assets/               README artwork (animated SMIL SVGs)
```

## Quick Start

```bash
git clone https://github.com/reyyanking110/Birthday-Wishes.git
cd Birthday-Wishes
npm install
npm run dev        # → http://localhost:3000  (landing)
                   # → http://localhost:3000/create  (studio)
```

Production build and preview:

```bash
npm run build
npm start
```

## Build & Deployment

Optimized for **Vercel** out of the box — import the repository, keep the default
Next.js framework preset (`npm run build`), and deploy. Short links need the
free [Supabase](https://supabase.com) storage described below; everything
else (landing, studio, legacy hash links, JSON import/export) works with no
configuration at all. Production is live at
**[hoor-birthday-surprise.vercel.app](https://hoor-birthday-surprise.vercel.app)**.

**Enabling `/b/<name>` links** — create the storage table (SQL in
[`supabase/birthday_surprises.sql`](supabase/birthday_surprises.sql)) in any
Supabase project, then set two environment variables (Project Settings →
API) on the deployment:

```
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon/publishable key>
```

Row Level Security allows the anon key only to read rows by slug and insert
new ones on that single table. Without these variables the studio explains
that link creation is unavailable, while drafts, previews, JSON
import/export and legacy `/s#c=…` links keep working.

If your project enables Vercel Deployment Protection, remember to allow public
access for the production deployment so recipients can open shared links without
signing in.

## Accessibility & Craft Details

- **Reduced motion** — `prefers-reduced-motion` calms the petals, envelope,
  hearts and scrolling; the letter settles complete and readable.
- **No autoplay, ever** — audio starts only from the player's play button.
- **Safe by construction** — every imported or linked config is sanitized and
  length-capped, themes are validated against the known ids, slugs are
  validated against a strict pattern before any storage lookup, and all
  values render as React text (no HTML injection surface).
- **Responsive & steady** — reserved heights and a loading veil prevent layout
  shift while fonts and glyphs settle.
- **Honest motion** — transform/opacity-only animation keeps the film at a smooth
  frame rate on modest phones.

## Contributing

Contributions are welcome — thoughtful motion, new themes, and accessibility
improvements especially.

```bash
git clone https://github.com/reyyanking110/Birthday-Wishes.git
cd Birthday-Wishes
npm install
npm run dev
```

Please keep changes focused, run `npm run build` before opening a pull request,
and describe the experience you changed (screenshots or a short screen recording
help a lot for animation work).

## License

Released under the [MIT License](LICENSE) — make it yours, and make someone's
day with it.

---

<p align="center">
  <img src="assets/readme-heart.svg" alt="heart" width="46">
</p>

<p align="center">
  <em>Made for birthdays everywhere — every petal, every word, yours to personalize.</em><br>
  <a href="#readme">Back to top ↑</a>
</p>
