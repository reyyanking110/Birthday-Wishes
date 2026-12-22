"use client";

/**
 * An elegant illustrated hand holding a fountain pen, drawn as crisp SVG so it
 * scales without blur and the nib tip lands on an exact, known coordinate.
 *
 * NIB TIP (the point that touches the "paper") is at viewBox coordinate
 *   (90, 235)  — exported as NIB_TIP below.
 *
 * The hand/forearm sit up-and-to-the-right of the tip, which is the natural
 * right-handed writing posture: the pen tip is below-left, the hand above-right.
 */
export const NIB_TIP = { x: 90, y: 235, vb: 360 };

export default function HandSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      className={className}
      style={{ width: "100%", height: "100%", overflow: "visible" }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skin" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f7d6b8" />
          <stop offset="0.5" stopColor="#ecb78d" />
          <stop offset="1" stopColor="#d6996c" />
        </linearGradient>
        <linearGradient id="skinShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3a87c" />
          <stop offset="1" stopColor="#c0855a" />
        </linearGradient>
        <linearGradient id="penBody" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#43435a" />
          <stop offset="0.5" stopColor="#232333" />
          <stop offset="1" stopColor="#121219" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8ecca" />
          <stop offset="0.45" stopColor="#dab863" />
          <stop offset="1" stopColor="#b0832f" />
        </linearGradient>
        <linearGradient id="sleeve" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9c2233" />
          <stop offset="1" stopColor="#460a18" />
        </linearGradient>
        <filter id="handShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000" floodOpacity="0.35" />
        </filter>
        <filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* contact shadow under the hand */}
      <ellipse cx="190" cy="262" rx="120" ry="34" fill="rgba(0,0,0,0.28)" filter="url(#softBlur)" />

      {/* ---------------- PEN (behind the hand) ---------------- */}
      {/* exposed lower barrel + section going down to the nib */}
      <line x1="108" y1="216" x2="142" y2="181" stroke="url(#penBody)" strokeWidth="22" strokeLinecap="round" />
      {/* main barrel */}
      <line x1="120" y1="206" x2="250" y2="64" stroke="url(#penBody)" strokeWidth="27" strokeLinecap="round" />
      {/* barrel highlight */}
      <line x1="128" y1="198" x2="242" y2="72" stroke="rgba(255,255,255,0.12)" strokeWidth="4" strokeLinecap="round" />
      {/* gold cap band near grip */}
      <line x1="150" y1="172" x2="166" y2="154" stroke="url(#gold)" strokeWidth="30" strokeLinecap="round" />
      {/* gold top finial */}
      <circle cx="250" cy="64" r="15" fill="url(#gold)" />
      {/* nib */}
      <path
        d="M90 235 L101 214 L123 211 L108 219 Z"
        fill="url(#gold)"
        stroke="rgba(120,80,20,0.5)"
        strokeWidth="0.6"
      />
      <line x1="90" y1="235" x2="109" y2="215" stroke="rgba(70,40,10,0.7)" strokeWidth="1.4" />
      <circle cx="110" cy="215" r="2.4" fill="rgba(70,40,10,0.7)" />

      {/* ---------------- SLEEVE / FOREARM ---------------- */}
      <line x1="252" y1="150" x2="360" y2="26" stroke="url(#sleeve)" strokeWidth="86" strokeLinecap="round" />
      {/* gold cuff ring at the wrist */}
      <line x1="236" y1="176" x2="276" y2="130" stroke="url(#gold)" strokeWidth="20" strokeLinecap="round" />

      {/* ---------------- HAND ---------------- */}
      <g filter="url(#handShadow)">
        {/* back of the hand */}
        <path
          d="M226 84 Q284 82 290 132 Q292 172 250 176 Q222 172 218 140 Q216 102 226 84 Z"
          fill="url(#skin)"
        />
        {/* thumb (wraps under the pen) */}
        <line x1="214" y1="150" x2="150" y2="190" stroke="url(#skinShade)" strokeWidth="24" strokeLinecap="round" />
        <line x1="212" y1="150" x2="158" y2="186" stroke="url(#skin)" strokeWidth="16" strokeLinecap="round" />
        {/* four fingers curling over the barrel */}
        <line x1="234" y1="92" x2="188" y2="150" stroke="url(#skinShade)" strokeWidth="21" strokeLinecap="round" />
        <line x1="244" y1="100" x2="198" y2="158" stroke="url(#skinShade)" strokeWidth="21" strokeLinecap="round" />
        <line x1="252" y1="112" x2="208" y2="168" stroke="url(#skinShade)" strokeWidth="20" strokeLinecap="round" />
        <line x1="258" y1="126" x2="220" y2="178" stroke="url(#skinShade)" strokeWidth="18" strokeLinecap="round" />
        {/* finger highlights (top edges) */}
        <line x1="232" y1="90" x2="190" y2="146" stroke="url(#skin)" strokeWidth="9" strokeLinecap="round" />
        <line x1="242" y1="98" x2="200" y2="154" stroke="url(#skin)" strokeWidth="9" strokeLinecap="round" />
        <line x1="250" y1="110" x2="210" y2="164" stroke="url(#skin)" strokeWidth="8" strokeLinecap="round" />
        {/* knuckle shading on back of hand */}
        <path d="M232 96 Q262 96 276 124" stroke="rgba(150,95,60,0.25)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
