"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";

/**
 * Romantic background-music player.
 *
 *  - Never autoplays (browsers block it and the brief forbids it).
 *  - First tries to load /music/romantic.mp3 (drop your own track there).
 *  - If that file is absent, it falls back to a gentle, generative Web-Audio
 *    pad + music-box arpeggio so the control always does something pleasant.
 *  - Play/pause and mute are fully wired.
 */
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const modeRef = useRef<"mp3" | "synth" | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const delayRef = useRef<DelayNode | null>(null);
  const schedRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  const applyGain = (on: boolean) => {
    const m = masterRef.current;
    const ctx = ctxRef.current;
    if (!m || !ctx) return;
    const target = on && !muted ? 0.18 : 0;
    m.gain.cancelScheduledValues(ctx.currentTime);
    m.gain.setTargetAtTime(target, ctx.currentTime, 0.4);
  };

  const startScheduler = () => {
    if (schedRef.current || !ctxRef.current) return;
    const scale = [440, 493.88, 554.37, 659.25, 739.99]; // A major pentatonic
    const tick = () => {
      const ctx = ctxRef.current;
      const delay = delayRef.current;
      const master = masterRef.current;
      if (!ctx || !delay || !master) return;
      const f = scale[stepRef.current % scale.length];
      stepRef.current += 1;
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = 0;
      o.connect(g);
      g.connect(delay);
      g.connect(master);
      const t = ctx.currentTime;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.1, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 1.1);
      o.start(t);
      o.stop(t + 1.2);
    };
    schedRef.current = setInterval(tick, 1150);
  };

  const stopScheduler = () => {
    if (schedRef.current) {
      clearInterval(schedRef.current);
      schedRef.current = null;
    }
  };

  const buildSynth = () => {
    const Ctx: typeof AudioContext =
      window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new Ctx();

    const master = ctx.createGain();
    master.gain.value = 0;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 1100;
    lowpass.Q.value = 0.6;
    master.connect(lowpass);
    lowpass.connect(ctx.destination);

    const swell = ctx.createGain();
    swell.gain.value = 0.85;
    swell.connect(master);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.15;
    lfo.connect(lfoGain);
    lfoGain.connect(swell.gain);
    lfo.start();

    const padFreqs = [110, 164.81, 220, 277.18, 329.63];
    padFreqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 ? "sine" : "triangle";
      o.frequency.value = f;
      o.detune.value = (i - 2) * 3;
      const g = ctx.createGain();
      g.gain.value = 0.12;
      o.connect(g);
      g.connect(swell);
      o.start();
    });

    const delay = ctx.createDelay();
    delay.delayTime.value = 0.34;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(swell);

    ctxRef.current = ctx;
    masterRef.current = master;
    delayRef.current = delay;
  };

  const toggle = async () => {
    if (!playing) {
      if (modeRef.current === "mp3" && audioRef.current) {
        audioRef.current.muted = muted;
        audioRef.current.volume = muted ? 0 : 0.85;
        await audioRef.current.play();
        setPlaying(true);
        return;
      }
      if (modeRef.current === "synth") {
        const ctx = ctxRef.current!;
        await ctx.resume();
        applyGain(true);
        startScheduler();
        setPlaying(true);
        return;
      }
      // first interaction: try an uploaded track, else generate one
      const a = new Audio("/music/romantic.mp3");
      a.loop = true;
      a.volume = muted ? 0 : 0.85;
      try {
        await a.play();
        audioRef.current = a;
        modeRef.current = "mp3";
        setPlaying(true);
      } catch {
        buildSynth();
        modeRef.current = "synth";
        const ctx = ctxRef.current!;
        await ctx.resume();
        applyGain(true);
        startScheduler();
        setPlaying(true);
      }
    } else {
      if (modeRef.current === "mp3" && audioRef.current) {
        audioRef.current.pause();
      } else if (modeRef.current === "synth") {
        applyGain(false);
        stopScheduler();
        ctxRef.current?.suspend();
      }
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (modeRef.current === "mp3" && audioRef.current) {
      audioRef.current.muted = next;
      audioRef.current.volume = next ? 0 : 0.85;
    } else if (modeRef.current === "synth") {
      // drive the gain directly with the NEW mute value (state hasn't updated yet)
      const m = masterRef.current;
      const ctx = ctxRef.current;
      if (m && ctx) {
        m.gain.cancelScheduledValues(ctx.currentTime);
        m.gain.setTargetAtTime(playing && !next ? 0.18 : 0, ctx.currentTime, 0.4);
      }
    }
  };

  useEffect(() => {
    return () => {
      stopScheduler();
      if (audioRef.current) audioRef.current.pause();
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="glass-panel flex items-center gap-1 rounded-full px-2 py-1.5 shadow-2xl">
        <span className="flex items-center gap-1.5 pl-2 pr-1 font-serif text-ivory/70" style={{ fontSize: 13 }}>
          <Music size={15} className="text-champagne-light" />
          <span className="hidden sm:inline">Soundtrack</span>
        </span>
        <button
          onClick={toggle}
          aria-label={playing ? "Pause music" : "Play music"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-burgundy/50 text-ivory transition-colors hover:bg-burgundy"
        >
          {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
        </button>
        <button
          onClick={toggleMute}
          aria-label={muted ? "Unmute music" : "Mute music"}
          className="flex h-10 w-10 items-center justify-center rounded-full text-ivory/80 transition-colors hover:bg-burgundy/40"
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </div>
  );
}
