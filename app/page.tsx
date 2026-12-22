import Link from "next/link";
import {
  Heart,
  Sparkles,
  ArrowRight,
  Play,
  PenLine,
  Palette,
  Share2,
  Flower2,
  PenTool,
  Link2,
  Music,
  Smartphone,
} from "lucide-react";
import Background from "@/components/Background";
import RosePetalsCanvas from "@/components/RosePetalsCanvas";
import { THEME_LIST, getTheme, themeStyle } from "@/lib/themes";

/**
 * Landing page — the front door of the universal platform.
 * Server component; atmosphere comes from the client Background + petal
 * canvas (Romantic Burgundy, the default theme).
 */
export default function LandingPage() {
  const romantic = getTheme("romantic");

  return (
    <div
      style={themeStyle(romantic)}
      className="relative min-h-screen overflow-x-clip"
    >
      <Background />
      <RosePetalsCanvas
        className="pointer-events-none fixed inset-0 z-[1]"
        density={0.8}
      />

      <div className="relative z-10">
        {/* ---------- nav ---------- */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Birthday Wishes home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 bg-burgundy/40">
              <Heart size={17} className="text-rose-blush" fill="currentColor" />
            </span>
            <span className="font-display text-lg font-semibold tracking-wide text-ivory">
              Birthday <span className="gold-text">Wishes</span>
            </span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-6" aria-label="Primary">
            <Link href="#how" className="hidden font-serif text-ivory/75 transition-colors hover:text-ivory sm:inline">
              How it works
            </Link>
            <Link href="#themes" className="hidden font-serif text-ivory/75 transition-colors hover:text-ivory sm:inline">
              Themes
            </Link>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-burgundy/50 px-5 py-2.5 font-serif text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:bg-burgundy"
            >
              <Sparkles size={15} className="text-champagne-light" />
              Create yours
            </Link>
          </nav>
        </header>

        {/* ---------- hero ---------- */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pb-24 pt-10 lg:grid-cols-2 lg:pt-16">
          <div className="text-center lg:text-left">
            <p
              className="font-serif italic text-rose-blush"
              style={{ fontSize: "clamp(13px, 3vw, 17px)", letterSpacing: "0.32em" }}
            >
              A BIRTHDAY FILM, MADE BY YOU
            </p>
            <h1
              className="font-display mt-5 font-semibold leading-[1.04] text-ivory"
              style={{ fontSize: "clamp(42px, 7vw, 78px)" }}
            >
              Some wishes deserve
              <span className="gold-text block">to be written by hand.</span>
            </h1>
            <p
              className="mx-auto mt-6 max-w-md font-serif text-ivory/78 lg:mx-0"
              style={{ fontSize: "clamp(16px, 3.6vw, 20px)", lineHeight: 1.65 }}
            >
              Create a cinematic birthday surprise — falling rose petals, a
              wax-sealed letter, and a hand that writes your exact words —
              then send it with a single link. No account needed.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                href="/create"
                className="group inline-flex items-center gap-2.5 rounded-full border border-champagne/60 bg-burgundy/60 px-8 py-4 font-serif text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:bg-burgundy"
                style={{ fontSize: 17 }}
              >
                <PenLine size={18} className="text-champagne-light" />
                Create Your Surprise
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/s"
                className="inline-flex items-center gap-2.5 rounded-full border border-ivory/25 px-7 py-4 font-serif text-ivory/85 backdrop-blur-sm transition-all hover:border-ivory/50 hover:text-ivory"
                style={{ fontSize: 17 }}
              >
                <Play size={16} className="text-champagne-light" fill="currentColor" />
                Watch the demo
              </Link>
            </div>
            <p className="mt-7 font-serif text-sm italic text-ivory/55">
              No sign-up · One link carries everything · Works on any phone
            </p>
          </div>

          {/* envelope teaser */}
          <div className="relative mx-auto w-full max-w-[400px]" aria-hidden="true">
            <div
              className="animate-glowPulse pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgb(var(--c-rose-dusty) / 0.22), transparent 65%)",
                filter: "blur(10px)",
              }}
            />
            <div className="animate-drift relative">
              {/* paper peeking out */}
              <div className="paper-texture absolute left-1/2 top-[-14%] h-[72%] w-[76%] -translate-x-1/2 -rotate-2 rounded-lg shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)]">
                <div className="space-y-2.5 p-5 pt-6">
                  <div className="h-[3px] w-2/3 rounded-full bg-rose-dusty/50" />
                  <div className="h-[3px] w-5/6 rounded-full bg-ink/25" />
                  <div className="h-[3px] w-4/6 rounded-full bg-ink/20" />
                  <div className="h-[3px] w-3/6 rounded-full bg-ink/15" />
                </div>
              </div>
              {/* envelope body */}
              <div className="relative mt-[18%] aspect-[4/2.9] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-ivory-warm to-ivory-deep shadow-[0_35px_70px_-20px_rgba(0,0,0,0.8)] ring-1 ring-champagne/30">
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    background:
                      "linear-gradient(135deg, transparent 47%, rgb(var(--c-burgundy) / 0.16) 49%, transparent 51%), linear-gradient(45deg, transparent 47%, rgb(var(--c-burgundy) / 0.16) 49%, transparent 51%)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-0 h-[45%]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgb(var(--c-burgundy-ink) / 0.20), transparent)",
                  }}
                />
                {/* flap */}
                <div
                  className="absolute inset-x-0 top-0 h-[58%]"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background:
                      "linear-gradient(180deg, rgb(var(--c-ivory-warm)), rgb(var(--c-ivory-deep)))",
                  }}
                />
                {/* wax seal */}
                <div
                  className="absolute left-1/2 top-[52%] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, rgb(var(--c-burgundy-rich) / 0.95), rgb(var(--c-burgundy)) 72%)",
                    boxShadow:
                      "0 3px 8px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.3)",
                  }}
                >
                  <span className="font-script text-lg leading-none text-ivory">♡</span>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-6 h-5 w-3/4 rounded-[50%] bg-black/50 blur-md" />
          </div>
        </section>

        {/* ---------- how it works ---------- */}
        <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pb-24">
          <h2 className="gold-text font-display text-center font-semibold" style={{ fontSize: "clamp(30px, 5.5vw, 48px)" }}>
            How it works
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center font-serif italic text-ivory/70" style={{ fontSize: 17 }}>
            From first word to final petal in three quiet steps.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: PenLine,
                step: "I",
                title: "Write your words",
                text: "Their name, your headline, the letter itself, your closing and signature — typed once, written by hand in the film, exactly as you wrote it.",
              },
              {
                icon: Palette,
                step: "II",
                title: "Choose the mood",
                text: "Five art-directed themes dress the petals, paper and light — from Romantic Burgundy to Minimal Ivory. Preview everything live as you type.",
              },
              {
                icon: Share2,
                step: "III",
                title: "Send one link",
                text: "Generate a shareable URL that carries the whole surprise inside it. They open it, the film plays — no account, no app, nothing to install.",
              },
            ].map((c) => (
              <div key={c.step} className="glass-panel rounded-3xl p-7 shadow-2xl">
                <div className="flex items-center justify-between">
                  <c.icon size={26} className="text-champagne-light" />
                  <span className="font-display text-sm tracking-[0.3em] text-rose-blush/70">{c.step}</span>
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-ivory">{c.title}</h3>
                <p className="mt-3 font-serif leading-relaxed text-ivory/72" style={{ fontSize: 16.5 }}>
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- features ---------- */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-24">
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: PenTool,
                title: "Hand-written, truly",
                text: "A hand and fountain pen travel the page, laying down every character in sync with the nib — pauses, line breaks and all.",
              },
              {
                icon: Flower2,
                title: "Living rose petals",
                text: "A perpetual canvas of petals with real flutter, gusts and depth — near ones large and soft, far ones small and swift.",
              },
              {
                icon: Link2,
                title: "One link, whole surprise",
                text: "Your link is short and personal — /b/ayesha-style. Copy it, share it natively, or open it anywhere — it just works.",
              },
              {
                icon: Palette,
                title: "Five cinematic themes",
                text: "Romantic Burgundy, Champagne Elegance, Midnight Celebration, Soft Pastel and Minimal Ivory — each fully coordinated.",
              },
              {
                icon: Music,
                title: "Soundtrack, on tap",
                text: "A gentle generative score by default, or drop in your own MP3. Audio only ever starts when they press play.",
              },
              {
                icon: Smartphone,
                title: "Made for every screen",
                text: "Fluid typography, touch-friendly controls and reduced-motion support — beautiful on any phone, tablet or desktop.",
              },
            ].map((f) => (
              <div key={f.title} className="flex gap-4">
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/35 bg-burgundy/40">
                  <f.icon size={19} className="text-champagne-light" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ivory">{f.title}</h3>
                  <p className="mt-1.5 font-serif leading-relaxed text-ivory/70" style={{ fontSize: 16 }}>
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- themes ---------- */}
        <section id="themes" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pb-24">
          <h2 className="gold-text font-display text-center font-semibold" style={{ fontSize: "clamp(30px, 5.5vw, 48px)" }}>
            Five ways to say it
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center font-serif italic text-ivory/70" style={{ fontSize: 17 }}>
            Every theme re-dresses the petals, paper, light and type — tap one to begin with it.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {THEME_LIST.map((t) => (
              <Link
                key={t.id}
                href={`/create?theme=${t.id}`}
                style={themeStyle(t)}
                className="group relative overflow-hidden rounded-3xl ring-1 ring-champagne/25 transition-transform duration-300 hover:-translate-y-1"
                aria-label={`Create with the ${t.label} theme`}
              >
                <div
                  className="h-36"
                  style={{
                    background:
                      "radial-gradient(120% 140% at 50% 0%, rgb(var(--c-burgundy-rich)) 0%, rgb(var(--c-burgundy-deep)) 65%, rgb(var(--c-burgundy-ink)) 100%)",
                  }}
                >
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    <span className="font-script text-3xl text-rose-blush">♡</span>
                    <span className="flex gap-1.5">
                      {t.swatch.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full ring-1 ring-white/25"
                          style={{ background: hex }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
                <div className="bg-burgundy-deep/70 p-5 backdrop-blur-sm">
                  <h3 className="font-display text-base font-semibold text-ivory">{t.label}</h3>
                  <p className="mt-1.5 font-serif text-sm leading-snug text-ivory/65">{t.tagline}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-serif text-sm text-champagne-light">
                    Use this theme
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------- final CTA ---------- */}
        <section className="mx-auto w-full max-w-4xl px-6 pb-28 text-center">
          <h2
            className="font-display font-semibold leading-[1.08] text-ivory"
            style={{ fontSize: "clamp(32px, 6vw, 58px)" }}
          >
            Someone you love has a
            <span className="gold-text block">birthday coming.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md font-serif italic text-ivory/70" style={{ fontSize: 18 }}>
            Write them a film instead of a greeting card.
          </p>
          <Link
            href="/create"
            className="group mt-9 inline-flex items-center gap-2.5 rounded-full border border-champagne/60 bg-burgundy/60 px-9 py-4 font-serif text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:bg-burgundy"
            style={{ fontSize: 17 }}
          >
            <Sparkles size={18} className="text-champagne-light" />
            Create Your Surprise
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </section>

        {/* ---------- footer ---------- */}
        <footer className="border-t border-champagne/10">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-6 py-10 text-center">
            <Heart size={18} className="text-rose-blush" fill="currentColor" />
            <p className="font-serif italic text-ivory/60" style={{ fontSize: 15 }}>
              Birthday Wishes — a little film, made with love, for whoever you love.
            </p>
            <nav className="flex gap-6 font-serif text-sm text-ivory/55" aria-label="Footer">
              <Link href="#how" className="transition-colors hover:text-ivory">How it works</Link>
              <Link href="#themes" className="transition-colors hover:text-ivory">Themes</Link>
              <Link href="/create" className="transition-colors hover:text-ivory">Create yours</Link>
              <Link href="/s" className="transition-colors hover:text-ivory">Watch demo</Link>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}
