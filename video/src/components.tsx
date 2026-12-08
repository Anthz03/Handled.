import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, F, H, W, display, mono, pop } from "./theme";
import { clamp, ease, popIn, sec } from "./anim";
import { words } from "./words";

// ---------- backgrounds ----------

// Off-white workbench with a faint dot grid that drifts slowly
export const Workbench: React.FC<{ color?: string; dot?: string; drift?: number }> = ({ color = C.paper, dot = "rgba(31,36,38,0.10)", drift = 0.4 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        backgroundImage: `radial-gradient(${dot} 2.2px, transparent 2.6px)`,
        backgroundSize: "44px 44px",
        backgroundPosition: `${-f * drift}px ${-f * drift * 0.5}px`,
      }}
    />
  );
};

// Film grain + soft vignette over everything, so flat shapes feel printed
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2) % 8;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={W} height={H} style={{ position: "absolute", opacity: 0.09, mixBlendMode: "multiply" }}>
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${seed})`} />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(31,36,38,0.22) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- brand ----------

// The 2×2 block "C" mark. `assemble` 0 → 1 flies the blocks in from the corners.
export const LogoMark: React.FC<{ size: number; accent?: string; body?: string; assemble?: number }> = ({ size, accent = C.steel, body = C.ink, assemble = 1 }) => {
  const a = assemble;
  const off = (dx: number, dy: number) => `translate(${dx * (1 - a) * 40}px, ${dy * (1 - a) * 40}px) rotate(${(1 - a) * dx * 90}deg)`;
  const box = (x: number, y: number, fill: string, op: number, dx: number, dy: number) => (
    <rect x={x} y={y} width="12" height="12" rx="2.5" fill={fill} opacity={op} style={{ transform: off(dx, dy), transformOrigin: `${x + 6}px ${y + 6}px`, transformBox: "view-box" }} />
  );
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} style={{ overflow: "visible" }}>
      {box(2, 2, accent, 1, -1, -1)}
      {box(18, 2, body, 0.95, 1, -1)}
      {box(2, 18, body, 0.95, -1, 1)}
      {box(18, 18, body, 0.18, 1, 1)}
      <rect x="13" y="6.5" width="6" height="3" fill={accent} opacity={a} />
      <rect x="6.5" y="13" width="3" height="6" fill={accent} opacity={a} />
    </svg>
  );
};

// "handled." with each letter hopping in from frame `at`
export const Wordmark: React.FC<{ size: number; at: number; color?: string; dot?: string }> = ({ size, at, color = C.ink, dot = C.signal }) => {
  const f = useCurrentFrame();
  const letters = "handled".split("");
  return (
    <div style={{ display: "flex", alignItems: "baseline", ...display(size, { color, letterSpacing: "-0.045em" }) }}>
      {letters.map((l, i) => {
        const p = popIn(f, at + i * 2.2, { damping: 9, stiffness: 220 });
        return (
          <span key={i} style={{ display: "inline-block", transform: `translateY(${(1 - p) * size * 0.6}px) scale(${0.4 + p * 0.6})`, opacity: Math.min(1, p * 2) }}>
            {l}
          </span>
        );
      })}
      <span
        style={{
          display: "inline-block",
          color: dot,
          WebkitTextStroke: `${Math.max(3, size / 40)}px ${C.ink}`,
          transform: `scale(${popIn(f, at + 18, { damping: 6, stiffness: 260 })})`,
        }}
      >
        .
      </span>
    </div>
  );
};

// ---------- sticker pieces ----------

export const Sticker: React.FC<{
  children: React.ReactNode;
  at: number;
  x: number;
  y: number;
  rotate?: number;
  bg?: string;
  color?: string;
  size?: number;
  pad?: string;
  radius?: number;
  shadow?: number;
  from?: "pop" | "slap";
  style?: React.CSSProperties;
  anchor?: "center" | "left";
}> = ({ children, at, x, y, rotate = -4, bg = C.signal, color = C.ink, size = 34, pad = "14px 26px", radius = 18, shadow = 8, from = "pop", style, anchor = "center" }) => {
  const f = useCurrentFrame();
  const p = popIn(f, at, from === "slap" ? { damping: 8, stiffness: 260, mass: 0.6 } : {});
  const s = from === "slap" ? interpolate(p, [0, 1], [2.4, 1]) : p;
  const op = interpolate(f, [at, at + 3], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%) rotate(${rotate + (1 - p) * 12}deg) scale(${s})`,
        opacity: op,
        background: bg,
        color,
        borderRadius: radius,
        padding: pad,
        whiteSpace: "nowrap",
        ...pop(shadow),
        ...mono(size, { color }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Scrolling caution tape band
export const TapeBand: React.FC<{ y: number; rotate?: number; text?: string; speed?: number; height?: number; dark?: boolean }> = ({ y, rotate = 0, text, speed = 4, height = 64, dark = false }) => {
  const f = useCurrentFrame();
  const items = Array.from({ length: 14 });
  return (
    <div
      style={{
        position: "absolute",
        left: -200,
        width: W + 400,
        top: y,
        height,
        transform: `rotate(${rotate}deg)`,
        background: text ? (dark ? C.ink : C.signal) : `repeating-linear-gradient(-45deg, ${C.signal} 0 28px, ${C.ink} 28px 56px)`,
        backgroundSize: text ? undefined : "79.2px 79.2px",
        backgroundPosition: `${-f * speed}px 0`,
        borderTop: `5px solid ${C.ink}`,
        borderBottom: `5px solid ${C.ink}`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {text && (
        <div style={{ display: "flex", gap: 48, transform: `translateX(${-((f * speed) % 700)}px)`, whiteSpace: "nowrap" }}>
          {items.map((_, i) => (
            <span key={i} style={mono(height * 0.42, { color: dark ? C.signal : C.ink, letterSpacing: "0.12em" })}>
              {text} ✦
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// A diagonal caution-tape wipe that covers the cut at frame `at` (global frame)
export const TapeWipe: React.FC<{ at: number; dur?: number }> = ({ at, dur = 16 }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at - dur / 2, at + dur / 2], [0, 1], clamp);
  if (t <= 0 || t >= 1) return null;
  const x = interpolate(t, [0, 1], [-W * 1.6, W * 1.2]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: x,
          top: -400,
          width: W * 1.4,
          height: H + 800,
          transform: "skewX(-18deg)",
          background: `repeating-linear-gradient(-45deg, ${C.signal} 0 46px, ${C.ink} 46px 92px)`,
          backgroundSize: "130.1px 130.1px",
          borderLeft: `10px solid ${C.ink}`,
          borderRight: `10px solid ${C.ink}`,
        }}
      />
    </AbsoluteFill>
  );
};

// Comic burst lines radiating from a point
export const Burst: React.FC<{ x: number; y: number; at: number; color?: string; count?: number; r0?: number; r1?: number }> = ({ x, y, at, color = C.ink, count = 14, r0 = 160, r1 = 380 }) => {
  const f = useCurrentFrame();
  const t = ease(f, at, 14);
  const fade = interpolate(f, [at + 10, at + 26], [1, 0], clamp);
  if (f < at) return null;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: fade }}>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2 + 0.2;
        const a1 = r0 + (r1 - r0) * t * 0.4;
        const a2 = r0 + (r1 - r0) * t;
        return <line key={i} x1={x + Math.cos(a) * a1} y1={y + Math.sin(a) * a1} x2={x + Math.cos(a) * a2} y2={y + Math.sin(a) * a2} stroke={color} strokeWidth={12} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// Hand-drawn style arrow, drawn on over time
export const DoodleArrow: React.FC<{ x: number; y: number; at: number; rotate?: number; scale?: number; color?: string }> = ({ x, y, at, rotate = 0, scale = 1, color = C.ink }) => {
  const f = useCurrentFrame();
  const t = ease(f, at, 16);
  const len = 520;
  return (
    <svg width={260} height={200} viewBox="0 0 260 200" style={{ position: "absolute", left: x, top: y, transform: `rotate(${rotate}deg) scale(${scale})`, overflow: "visible" }}>
      <path d="M10 30 C 80 0, 150 40, 120 90 C 100 125, 60 100, 90 70 C 130 35, 210 80, 230 160" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - t)} />
      <path d="M200 150 L232 166 L238 128" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={t > 0.92 ? 1 : 0} />
    </svg>
  );
};

// ---------- characters ----------

// Flat, geometric student. `walk` drives the gait (frames); `look` turns the head slightly.
export const Student: React.FC<{
  x: number;
  y: number;
  scale?: number;
  walk?: number;
  walking?: boolean;
  variant: "a" | "b";
  look?: number;
  surprise?: number;
}> = ({ x, y, scale = 1, walk = 0, walking = true, variant, look = 0, surprise = 0 }) => {
  const ph = walk * 0.33 + (variant === "b" ? 1.4 : 0);
  const swing = walking ? Math.sin(ph) * 24 : 0;
  const bob = walking ? Math.abs(Math.sin(ph)) * -8 : 0;
  const skin = variant === "a" ? "#b9805a" : "#d9a679";
  const top = variant === "a" ? C.ink : C.sand;
  const pants = variant === "a" ? C.steel : C.ink;
  const bag = variant === "a" ? C.signal : C.steel;
  const hair = "#231a16";
  const stroke = { stroke: C.ink, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const eyeH = 9 - surprise * 0 + (surprise > 0 ? 6 * surprise : 0);
  return (
    <svg width={240 * scale} height={420 * scale} viewBox="0 0 240 420" style={{ position: "absolute", left: x - 120 * scale, top: y - 420 * scale, overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        {/* back leg */}
        <g transform={`rotate(${-swing} 120 268)`}>
          <rect x="104" y="262" width="30" height="120" rx="14" fill={pants} {...stroke} />
          <rect x="96" y="368" width="50" height="24" rx="12" fill={C.white} {...stroke} />
        </g>
        {/* back arm */}
        <g transform={`rotate(${swing * 0.9} 120 170)`}>
          <rect x="108" y="160" width="26" height="100" rx="13" fill={top} {...stroke} />
        </g>
        {/* backpack */}
        <rect x={variant === "a" ? 54 : 62} y="156" width="56" height="96" rx="18" fill={bag} {...stroke} />
        {/* body */}
        <rect x="80" y="146" width="84" height="132" rx="34" fill={top} {...stroke} />
        {variant === "b" && <rect x="104" y="146" width="10" height="132" fill={C.ink} opacity={0.85} />}
        {/* front leg */}
        <g transform={`rotate(${swing} 120 268)`}>
          <rect x="106" y="262" width="30" height="120" rx="14" fill={pants} {...stroke} />
          <rect x="104" y="368" width="50" height="24" rx="12" fill={C.white} {...stroke} />
        </g>
        {/* front arm */}
        <g transform={`rotate(${-swing * 0.9} 130 170)`}>
          <rect x="118" y="160" width="26" height="100" rx="13" fill={top} {...stroke} />
          <circle cx="131" cy="262" r="13" fill={skin} {...stroke} />
        </g>
        {/* head */}
        <g transform={`translate(${look * 6} 0)`}>
          <rect x="108" y="122" width="26" height="30" fill={skin} {...stroke} />
          <circle cx="122" cy="88" r="52" fill={skin} {...stroke} />
          {variant === "a" ? (
            // cap
            <g>
              <path d="M70 80 Q 122 20 174 80 Z" fill={C.signal} {...stroke} />
              <rect x="150" y="70" width="52" height="16" rx="8" fill={C.signal} {...stroke} />
            </g>
          ) : (
            // hair bun + glasses
            <g>
              <path d="M70 92 Q 66 30 122 32 Q 178 30 174 92 Q 160 58 122 56 Q 84 58 70 92 Z" fill={hair} {...stroke} />
              <circle cx="96" cy="40" r="20" fill={hair} {...stroke} />
              <circle cx="128" cy="92" r="15" fill="none" {...stroke} strokeWidth={4} />
              <circle cx="162" cy="92" r="15" fill="none" {...stroke} strokeWidth={4} />
              <line x1="143" y1="92" x2="147" y2="92" {...stroke} strokeWidth={4} />
            </g>
          )}
          <ellipse cx="130" cy="92" rx="5" ry={eyeH / 2 + 2} fill={C.ink} />
          <ellipse cx="162" cy="92" rx="5" ry={eyeH / 2 + 2} fill={C.ink} />
          {surprise > 0.3 ? (
            <ellipse cx="148" cy="118" rx="8" ry={6 + surprise * 6} fill={C.ink} />
          ) : (
            <path d="M136 114 Q 148 124 160 114" fill="none" {...stroke} strokeWidth={4} />
          )}
          <circle cx="118" cy="106" r="7" fill={C.pink} opacity={0.6} />
        </g>
      </g>
    </svg>
  );
};

// ---------- devices ----------

// Flat front-view laptop in the site's MacBook style; children render on the screen (1200×750 logical px)
export const Laptop: React.FC<{ x: number; y: number; scale?: number; children?: React.ReactNode }> = ({ x, y, scale = 1, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1300, transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: "center" }}>
    <div style={{ margin: "0 auto", width: 1240, height: 800, background: "#1a1c1e", borderRadius: "34px 34px 10px 10px", padding: 26, border: `6px solid ${C.ink}`, boxShadow: `14px 14px 0 ${C.ink}`, position: "relative" }}>
      <div style={{ position: "absolute", top: 6, left: "50%", width: 150, height: 18, background: "#0d0e0f", borderRadius: "0 0 12px 12px", transform: "translateX(-50%)", zIndex: 2 }} />
      <div style={{ width: "100%", height: "100%", borderRadius: 10, overflow: "hidden", background: C.white, position: "relative" }}>{children}</div>
    </div>
    <div style={{ width: 1300, height: 36, background: "linear-gradient(#d9dde0, #aeb4b8)", border: `6px solid ${C.ink}`, borderRadius: "6px 6px 40px 40px", marginTop: -4, position: "relative", boxShadow: `14px 14px 0 ${C.ink}` }}>
      <div style={{ position: "absolute", left: "50%", top: 0, width: 200, height: 12, background: "#9aa1a5", borderRadius: "0 0 14px 14px", transform: "translateX(-50%)" }} />
    </div>
  </div>
);

// Chunky phone; children render on the screen (420×860 logical px)
export const Phone: React.FC<{ x: number; y: number; scale?: number; rotate?: number; children?: React.ReactNode }> = ({ x, y, scale = 1, rotate = 0, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 470, height: 920, transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`, background: C.ink, borderRadius: 72, padding: 24, boxShadow: `16px 16px 0 ${C.signal}`, border: `6px solid ${C.ink}` }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 52, overflow: "hidden", background: C.white }}>
      <div style={{ position: "absolute", top: 16, left: "50%", width: 130, height: 36, background: C.ink, borderRadius: 20, transform: "translateX(-50%)", zIndex: 5 }} />
      {children}
    </div>
  </div>
);

// Map pin
export const Pin: React.FC<{ size: number; color?: string }> = ({ size, color = C.signal }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130">
    <path d="M50 124 C 30 92, 8 70, 8 46 A 42 42 0 0 1 92 46 C 92 70, 70 92, 50 124 Z" fill={color} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <circle cx="50" cy="46" r="15" fill={C.paper} stroke={C.ink} strokeWidth={7} />
  </svg>
);

// ---------- captions ----------

// Burned-in captions grouped into short phrases (break on punctuation or every 6 words)
const phrases = (() => {
  const out: { s: number; e: number; w: typeof words }[] = [];
  let cur: typeof words = [];
  words.forEach((w, i) => {
    cur.push(w);
    const brk = /[.,?!]$|\.\.\.$/.test(w.t) || cur.length >= 6 || i === words.length - 1;
    if (brk) {
      out.push({ s: cur[0].s, e: cur[cur.length - 1].e, w: cur });
      cur = [];
    }
  });
  return out;
})();

export const Captions: React.FC<{ hideBetween?: [number, number][] }> = ({ hideBetween = [] }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  if (hideBetween.some(([a, b]) => t >= a && t < b)) return null;
  const p = phrases.find((ph, i) => t >= ph.s - 0.05 && t < (phrases[i + 1]?.s ?? ph.e + 0.6) - 0.05 && t < ph.e + 0.6);
  if (!p) return null;
  const inP = ease(f, sec(p.s) - 2, 5);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 46, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ background: C.ink, color: C.paper, padding: "12px 26px", borderRadius: 16, fontFamily: F.body, fontWeight: 600, fontSize: 38, transform: `translateY(${(1 - inP) * 14}px)`, opacity: inP, display: "flex", gap: 11 }}>
        {p.w.map((w, i) => (
          <span key={i} style={{ color: t >= w.s ? (t < w.e + 0.15 ? C.signal : C.paper) : "rgba(238,241,242,0.45)" }}>
            {w.t}
          </span>
        ))}
      </div>
    </div>
  );
};
