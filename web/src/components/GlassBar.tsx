"use client";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pour } from "./Pour";

// The header's two controls as one piece of glass. As you scroll the first screen, "Free preview" stretches out of the
// Menu button (children), a neck forms between them, thins and snaps, and the two tips draw back into round ends;
// scrolling back undoes it. `merged` (menu open, or on the page it leads to) pulls them together whatever the scroll.
// The outline is worked out as a path, so it needs no filter and looks the same in every browser.
const GAP = 8;
const FROM = 0.45, TO = 0.85; // where it happens, in screens scrolled
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (v: number) => v * v * (3 - 2 * v);
const unsmooth = (v: number) => 0.5 - Math.sin(Math.asin(1 - 2 * v) / 3); // smooth's inverse
const ARC = Array.from({ length: 25 }, (_, i) => (i / 24) * Math.PI);
const NECK = Array.from({ length: 19 }, (_, i) => (1 - Math.cos((i / 18) * Math.PI)) / 2); // 0 at the waist, 1 at the rim

type Size = { p: number; m: number; h: number };
type Pt = [number, number];

function shape(s: number, { p, m, h }: Size) {
  const R = h / 2, W = p + GAP + m, mid = p + GAP / 2;
  const front = (p + GAP) * (1 - smooth(span(s, 0, 0.6)));
  const waist = 1 - smooth(span(s, 0.3, 0.74)); // the neck's thickness, as a share of the height
  const round = smooth(span(s, 0.74, 1)); // after the snap: pointed tips to round ends
  const loop = (pts: Pt[]) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;

  const start: Pt[] = ARC.map((a) => [front + R - R * Math.sin(a), R + R * Math.cos(a)]); // bottom to top
  const end: Pt[] = ARC.map((a) => [W - R + R * Math.sin(a), R - R * Math.cos(a)]); // top to bottom
  // One side of the neck, waist to rim. side: -1 left, 1 right; face: -1 top, 1 bottom
  const neck = (side: number, face: number): Pt[] => NECK.map((v) => {
    const u = waist + (1 - waist) * v;
    const drawn = R * 1.2 * unsmooth(v), cap = GAP / 2 + R * (1 - Math.sqrt(1 - u * u));
    return [mid + side * (drawn + (cap - drawn) * round), R + face * R * u];
  });
  const left = loop([...start, ...neck(-1, -1).reverse(), ...neck(-1, 1)]);
  if (waist === 1) return { left, all: loop([...start, ...end]) };
  if (waist > 0) return { left, all: loop([...start, ...neck(-1, -1).reverse(), ...neck(1, -1), ...end, ...neck(1, 1).reverse(), ...neck(-1, 1)]) };
  return { left, all: left + loop([...neck(1, -1), ...end, ...neck(1, 1).reverse()]) };
}

export function GlassBar({ merged, children }: { merged: boolean; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const pRef = useRef<HTMLDivElement>(null), mRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const screen = useMotionValue(0);
  useEffect(() => {
    const size = () => screen.set(window.innerHeight);
    size();
    window.addEventListener("resize", size);
    return () => window.removeEventListener("resize", size);
  }, [screen]);
  const scrub = useTransform(() => { const h = screen.get(), v = h ? span(scrollY.get(), FROM * h, TO * h) : 0; return reduce ? Math.round(v) : v; });
  const glide = useSpring(scrub, { stiffness: 260, damping: 40, restDelta: 0.001 }); // takes the edge off wheel steps
  const free = useMotionValue(merged ? 0 : 1);
  const s = useTransform(() => clamp((reduce ? scrub : glide).get()) * free.get());
  const [split, setSplit] = useState(false); // snapped apart: the button can be used
  useMotionValueEvent(s, "change", (v) => setSplit(v > 0.74));
  // How far down the page you are. Rests below the label, washes past it halfway, then fills up above it: a surface
  // sitting across the letters makes them hard to read
  const level = useTransform(scrollYProgress, [0, 0.47, 0.53, 1], [0.1, 0.2, 0.82, 1]);

  useLayoutEffect(() => {
    const p = pRef.current!, m = mRef.current!;
    const measure = () => setSize({ p: p.offsetWidth, m: m.offsetWidth, h: m.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    ro.observe(m);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const c = animate(free, merged ? 0 : 1, { duration: reduce ? 0 : 0.75, ease: [0.45, 0, 0.25, 1] });
    return () => c.stop();
  }, [merged, reduce, free]);

  const box = size ?? { p: 0, m: 0, h: 0 };
  const glass = useTransform(() => `path("${shape(s.get(), box).all}")`);
  const vessel = useTransform(() => `path("${shape(s.get(), box).left}")`);
  const edge = useTransform(() => shape(s.get(), box).all);
  const shown = useTransform(() => span(s.get(), 0.44, 0.6)); // the label, once the glass is long enough to hold it: it can rest at any point

  return (
    <div className="pointer-events-none relative flex" style={{ gap: GAP }}>
      {size && (
        <div aria-hidden="true" className="absolute inset-0">
          <motion.div className="glass absolute inset-0" style={{ clipPath: glass }} />
        </div>
      )}
      <motion.div ref={pRef} inert={!split} style={{ opacity: shown }} className={`relative ${split ? "pointer-events-auto" : ""}`}>
        <Pour href="/start-project" level={level} slope={40} clip={vessel} className="h-11 text-sm rounded-full [--over:8px] [--px:.875rem] sm:[--px:1.25rem]"><span className="max-[350px]:hidden">Free preview</span><span className="min-[350.01px]:hidden">Preview</span></Pour>
      </motion.div>
      <div ref={mRef} className={`pointer-events-auto relative ${size ? "" : "rounded-full bg-ink"}`}>{children}</div>
      {size && (
        <svg aria-hidden="true" className="absolute inset-y-0 h-full overflow-visible" style={{ left: 0, width: size.p + GAP + size.m }}>
          <motion.path d={edge} fill="none" stroke="url(#glass-lit)" strokeWidth="1" />
          <defs>
            <linearGradient id="glass-lit" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={size.h}>
              <stop offset="0" stopColor="var(--color-paper)" stopOpacity=".7" />
              <stop offset=".5" stopColor="var(--color-paper)" stopOpacity=".16" />
              <stop offset="1" stopColor="var(--color-paper)" stopOpacity=".38" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </div>
  );
}

// Live light-bending at the glass's edges. Only Chromium can run an SVG filter on what is behind an element; SiteShell
// switches it on there (html[data-bend]) and every other browser keeps the plain blur.
const ramp = (id: string, c: (v: number) => string, dir: string) =>
  `<linearGradient id="${id}" ${dir}><stop offset="0" stop-color="${c(255)}"/><stop offset=".22" stop-color="${c(128)}"/><stop offset=".78" stop-color="${c(128)}"/><stop offset="1" stop-color="${c(0)}"/></linearGradient>`;
const MAP = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="44" viewBox="0 0 200 44" preserveAspectRatio="none"><defs>${ramp("x", (v) => `rgb(${v},0,0)`, 'x2="1" y2="0"')}${ramp("y", (v) => `rgb(0,${v},0)`, 'x2="0" y2="1"')}</defs><rect width="200" height="44" fill="url(#x)"/><rect width="200" height="44" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`,
)}`;
export function BendFilter() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="bend" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feImage href={MAP} preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="26" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
