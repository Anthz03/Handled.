"use client";
import { easeInOut, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Edge } from "./Liquid";
import { CutText } from "./Motion";
import { Pour } from "./Pour";
import { usePinProgress } from "@/lib/usePinProgress";
import { smoothScroll } from "@/lib/lenis";

// Painted after the page is up
const SampleSiteCanvas = dynamic(() => import("./SampleSiteCanvas"), { ssr: false });

// Dark hero. The headline is sliced on the menu's diagonal; as you scroll a drop of glass lands on the cut and runs along it, magnifying
// whatever letters are under it as the halves slide off behind the window, and the slab spreads into the frame of a browser window on the sample café
// site that rises through the gap. It straightens and grows to most of the screen (never all of it), then the café site scrolls inside it, and
// the pin lets go so the window moves on with the page into the next section (children). Everything follows the scroll
// through a spring; only transform and opacity change per frame (and, while the headline is there, its clip). A still and complete page under reduced motion.

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const HEADLINE = "We build your website first.";
const TILT = 24; // degrees the window leans back at the start
const CORNER = 28; // the window's corner radius (--radius-2xl)
const DEPTH = 1400; // the stage's perspective, px
const MAGNIFY = 0.2; // how much larger the headline is through the glass
const BAR = 44; // browser bar height, px

type Boxes = Record<"vw" | "vh" | "hx" | "hy" | "hw" | "hh" | "wx" | "wy" | "ww" | "wh" | "em", number>;

export function WindowHero({ children }: { children: React.ReactNode }) {
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const site = useRef<HTMLDivElement>(null);
  const { p: raw, lift, reduce } = usePinProgress(pin, 1, stage);
  // A light spring: just enough to take the edge off wheel steps, without trailing behind the scroll
  const p = useSpring(raw, { stiffness: 260, damping: 40, restDelta: 0.0001 });

  // How far the café site can scroll inside the window (its height, bar padding included, less the window's), measured
  const room = useMotionValue(0);
  const measure = useCallback(() => {
    if (site.current && win.current) room.set(Math.max(0, site.current.offsetHeight - win.current.offsetHeight));
  }, [room]);
  useEffect(() => {
    if (!site.current || !win.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(site.current);
    ro.observe(win.current);
    return () => ro.disconnect();
  }, [measure]);

  // Timeline (p 0 → 1)
  //   0    → 0.05  a drop of glass lands and runs along the cut
  //   0.05 → 0.3   the headline's halves slide off, behind the window
  //   0.07 → 0.34  the slab spreads into the window's frame
  //   0    → 0.34  the window rises, straightens and grows
  //   0.28 → 0.9   the café site scrolls inside it
  const flat = useTransform(p, (v) => smooth(span(v, 0, 0.34)));
  // Start drop (--y0) comes from CSS, per breakpoint, so the server and the browser draw the same thing
  // The turn across the story, as the projects phone had: faces left at the start, right at the end, eased through
  // the middle (degrees about the vertical axis; a little lean forward as it leaves)
  const turn = useTransform(p, [0, 0.3, 0.9, 1], [-14, -6, 6, 10], { ease: easeInOut });
  const lean = useTransform(p, [0.9, 1], [0, -4], { ease: easeInOut });
  const frame = useTransform(() => {
    const f = flat.get();
    return `translate3d(0, calc(${1 - f} * var(--y0)), 0) rotateX(${(1 - f) * TILT + lean.get()}deg) rotateY(${turn.get()}deg) scale(${0.86 + 0.14 * f})`;
  });
  // The café site scrolls with a gentle ease in and out, like a page under a flick
  const scrollY = useTransform(() => `translate3d(0, ${-easeInOut(span(p.get(), 0.28, 0.9)) * room.get()}px, 0)`);
  const caption = useTransform(p, [0.3, 0.38], [0, 1]);
  // Back to plain ink before the pin lets go, so the stage meets the next section without a seam
  const lights = useTransform(p, [0, 0.86, 1], [1, 1, 0]);
  // The spotlight starts on the headline (--sx, --sy from CSS, per breakpoint) and follows the window to the middle
  const spot = useTransform(p, (v) => {
    const m = smooth(span(v, 0.02, 0.3));
    return `translate3d(calc(${1 - m} * var(--sx) + ${m * 50}vw), calc(${1 - m} * var(--sy) + ${m * 55}svh), 0)`;
  });
  // The headline's halves part along the cut, far enough to leave the screen at any width
  const split = useTransform(p, (v) => 190 * Math.pow(span(v, 0.055, 0.3), 1.7));
  const restOpacity = useTransform(p, [0.01, 0.09], [1, 0]);
  const restVisibility = useTransform(restOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));
  const headVisibility = useTransform(p, (v) => (v < 0.3 ? "visible" : "hidden")); // both halves are off the screen by then

  // The glass slab: starts as a drop on the headline's cut, runs along it into a capsule, then turns level and spreads to sit RIM outside
  // the window, whose moves it shares from there on. Laid out from measured boxes (layout, so the menu's turn is ignored)
  const head = useRef<HTMLHeadingElement>(null);
  const [at, setAt] = useState<Boxes | null>(null);
  useEffect(() => {
    const h = head.current, w = win.current, st = stage.current;
    if (!h || !w || !st) return;
    const size = () => {
      const par = h.offsetParent as HTMLElement | null;
      if (!par) return; // off the page: the observer fires once more while navigating away
      setAt({ vw: st.offsetWidth, vh: st.offsetHeight, hx: par.offsetLeft + h.offsetLeft, hy: par.offsetTop + h.offsetTop, hw: h.offsetWidth, hh: h.offsetHeight, wx: w.offsetLeft, wy: w.offsetTop, ww: w.offsetWidth, wh: w.offsetHeight, em: parseFloat(getComputedStyle(h).fontSize) });
    };
    const ro = new ResizeObserver(size);
    [h, w, st].forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [reduce]);
  const slab = (v: number) => {
    const b = at!, rim = b.vw < 768 ? 8 : 14, m = smooth(span(v, 0.07, 0.34));
    const mix = (a: number, z: number) => a + (z - a) * m;
    const drop = b.em * 1.35 * smooth(span(v, 0, 0.03)), run = smooth(span(v, 0.012, 0.06));
    const w = mix(drop + (Math.max(b.hw * 1.12, drop) - drop) * run, b.ww + 2 * rim), h = mix(drop, b.wh + 2 * rim);
    return { m, rim, w, h, r: mix(h / 2, CORNER + rim), x: mix(b.hx + b.hw / 2, b.wx + b.ww / 2) - w / 2, y: mix(b.hy + b.hh / 2, b.wy + b.wh / 2) - h / 2 };
  };
  const slabW = useTransform(() => (at ? slab(p.get()).w : 0));
  const slabH = useTransform(() => (at ? slab(p.get()).h : 0));
  const slabR = useTransform(() => (at ? slab(p.get()).r : 0));
  const slabOrigin = useTransform(() => { if (!at) return "50% 50%"; const q = slab(p.get()); return `50% ${(q.h / 2) * (1 - q.m) + q.rim * q.m}px`; });
  const slabMove = useTransform(() => {
    if (!at) return "none";
    const q = slab(p.get()), f = flat.get();
    return `translate3d(${q.x}px, ${q.y}px, 0) rotateX(${((1 - f) * TILT + lean.get()) * q.m}deg) rotateY(${turn.get() * q.m}deg) rotateZ(${8 * (1 - q.m)}deg)`;
  });
  const slabOpacity = useTransform(p, [0, 0.008], [0, 1]);
  // The slab's outline as it appears on the stage (the same turns and perspective as slabMove), and its centre
  const outline = () => {
    const v = p.get();
    if (!at || v <= 0 || v >= 0.3) return null;
    const q = slab(v), f = flat.get(), rad = Math.PI / 180, oy = (q.h / 2) * (1 - q.m) + q.rim * q.m;
    const ax = ((1 - f) * TILT + lean.get()) * q.m * rad, ay = turn.get() * q.m * rad, az = 8 * (1 - q.m) * rad;
    const put = (px: number, py: number) => {
      const x0 = px - q.w / 2, y0 = py - oy;
      const x1 = x0 * Math.cos(az) - y0 * Math.sin(az), y1 = x0 * Math.sin(az) + y0 * Math.cos(az);
      const x = x1 * Math.cos(ay), z1 = -x1 * Math.sin(ay);
      const y = y1 * Math.cos(ax) - z1 * Math.sin(ax), z = y1 * Math.sin(ax) + z1 * Math.cos(ax);
      const k = DEPTH / (DEPTH - z), cx = at.vw / 2, cy = at.vh / 2;
      return [cx + (q.x + q.w / 2 + x - cx) * k, cy + (q.y + oy + y - cy) * k];
    };
    const c = Math.min(q.r, q.w / 2, q.h / 2);
    const pts = [[q.w - c, c], [q.w - c, q.h - c], [c, q.h - c], [c, c]].flatMap(([x, y], n) =>
      Array.from({ length: 13 }, (_, k) => { const a = (n - 1 + k / 12) * (Math.PI / 2); return put(x + c * Math.cos(a), y + c * Math.sin(a)); }));
    return { pts, mid: put(q.w / 2, q.h / 2), m: q.m, v };
  };
  const path = (pts: number[][], dx = 0, dy = 0) => `M${pts.map(([x, y]) => `${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}`).join("L")}Z`;
  // The headline shows around the glass; through it, the same moving halves show larger
  const around = useTransform(() => { const o = outline(); return o ? `path(evenodd, "M-9999 -9999H9999V9999H-9999Z${path(o.pts, at!.hx, at!.hy)}")` : "none"; });
  const through = useTransform(() => { const o = outline(); return o ? `path("${path(o.pts)}")` : "inset(100%)"; });
  const magnify = useTransform(() => {
    const o = outline();
    if (!o) return "none";
    const k = MAGNIFY * smooth(span(o.v, 0, 0.015)) * (1 - o.m); // flattens out as it spreads into the frame
    return `translate(${-o.mid[0] * k}px, ${-o.mid[1] * k}px) scale(${1 + k})`;
  });

  // Jump past the scroll story to where the window has finished
  const skipIntro = () => {
    const el = pin.current;
    if (!el) return;
    const end = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight - window.innerHeight;
    smoothScroll.lenis?.scrollTo(end, { immediate: true, force: true });
    window.scrollTo(0, end);
  };

  const headline = (
    <div className={`container-x ${reduce ? "relative pt-32" : "absolute inset-x-0 top-[14svh] md:top-[16svh]"}`}>
      {/* Under the window (z-10), so its halves slide off behind it; the text and buttons below stay over it */}
      <motion.h1 ref={head} style={reduce ? undefined : { clipPath: around, visibility: headVisibility }} className="hero-type relative z-[5] [--kerf:.016em] max-w-[11ch] md:max-w-[13ch]"><CutText split={reduce ? undefined : split}>{HEADLINE}</CutText></motion.h1>
      <motion.div style={reduce ? undefined : { opacity: restOpacity, visibility: restVisibility }} className="relative z-20 mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-mist">Free homepage preview for Metro Manila businesses. Pay if you like it.</p>
          <p className="mt-4 text-lg font-semibold text-sand">From ₱8,000, live in 1–2 weeks.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Pour href="/start-project" className="h-14 text-base [--px:1.75rem]">Get my free preview <ArrowUpRight className="h-5 w-5" /></Pour>
          {!reduce && (
            <button type="button" onClick={skipIntro} className="min-h-[44px] text-sm font-semibold text-mist underline decoration-mist/40 underline-offset-[6px] transition-colors hover:text-paper">
              Skip the intro
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );

  const bar = (
    <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-2 border-b border-black/10 bg-[#ece7dc] px-4" style={{ height: BAR }}>
      <span className="h-3 w-3 rounded-full bg-[#e0b2a8]" />
      <span className="h-3 w-3 rounded-full bg-[#e6d3a3]" />
      <span className="h-3 w-3 rounded-full bg-[#b9cfa4]" />
      <span className="mx-auto rounded-full bg-white/70 px-6 py-1 font-mono text-xs text-[#666d62]">leafandwhisk.ph</span>
    </div>
  );
  // The window's size: most of the screen, never all of it
  const windowBox = "relative h-[64svh] w-[88vw] overflow-hidden rounded-2xl bg-[#f5f0e6] md:h-[min(72svh,46vw)] md:w-[min(86vw,1180px)]";

  if (reduce)
    return (
      <section className="relative bg-ink text-paper on-dark" id="intro" aria-label="Intro">
        {headline}
        <div className="mt-12 flex justify-center pb-16">
          <div aria-hidden="true" className={`${windowBox} shadow-[0_0_0_8px_rgba(184,191,194,0.16),0_0_0_9px_rgba(238,241,242,0.3)]`}>
            {bar}
            <div style={{ paddingTop: BAR }}><SampleSiteCanvas /></div>
          </div>
        </div>
        {children}
        <Edge at="bottom" />
      </section>
    );

  return (
    <section className="relative bg-ink text-paper on-dark" id="intro" aria-label="Intro">
      <div ref={pin} className="relative">
        <motion.div ref={stage} style={{ y: lift }} className="sticky top-0 h-[100svh] overflow-hidden">
          {/* Spotlight: the stage drops toward black away from the middle, with a cool white glow and one band of light on the cut */}
          <motion.div style={{ opacity: lights }} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [--sx:45vw] [--sy:32svh] md:[--sx:34vw] md:[--sy:32svh]">
            {/* The pool of light: a vignette just big enough to cover the screen wherever the spot is, moved as a whole (a transform, no repaint). Kept small, and the beams are soft gradients rather than blur filters, because the open menu turns the whole page and every layer on screen is redrawn each frame */}
            <motion.div style={{ transform: spot }} className="absolute left-0 top-0">
              <div className="absolute left-0 top-0 h-[140svh] w-[140vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_34%_45%_at_50%_50%,transparent_0%,rgba(5,6,7,0.55)_60%,rgba(5,6,7,0.92)_100%)]" />
              <div className="absolute left-0 top-0 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(238,241,242,0.2),rgba(184,191,194,0.16)_30%,rgba(184,191,194,0.05)_60%,transparent)]" />
            </motion.div>
            <div className="absolute -left-[20vw] top-[58svh] h-[60svh] w-[140vw] rotate-8 bg-[linear-gradient(180deg,transparent,rgba(209,191,168,0.12)_38%,transparent_88%)]" />
          </motion.div>
          {/* The window, centred once flat; it starts low, leaning back, just its top showing at the bottom of the screen */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pt-[6svh] [perspective:1400px] [--y0:63svh] md:[--y0:67svh]">
            <motion.div
              ref={win}
              aria-hidden="true"
              style={{ transform: frame }}
              className={`${windowBox} origin-top shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(238,241,242,0.1)] will-change-transform`}
            >
              {bar}
              <motion.div ref={site} style={{ transform: scrollY, paddingTop: BAR }} className="will-change-transform">
                <SampleSiteCanvas onReady={measure} />
              </motion.div>
            </motion.div>
          </div>
          <motion.p style={{ opacity: caption }} className="absolute inset-x-0 bottom-[3svh] text-center text-sm font-semibold text-mist">
            A sample homepage, the kind we build you first
          </motion.p>
          {headline}
          {/* What the glass shows of the headline */}
          {at && (
            <motion.div aria-hidden="true" style={{ clipPath: through, visibility: headVisibility }} className="pointer-events-none absolute inset-0 z-[6]">
              <motion.div style={{ transform: magnify }} className="absolute inset-0 origin-top-left">
                <div style={{ left: at.hx, top: at.hy, width: at.hw }} className="hero-type absolute font-display text-balance text-paper [--kerf:.016em]"><CutText split={split}>{HEADLINE}</CutText></div>
              </motion.div>
            </motion.div>
          )}
          {/* The glass slab, clear over the window: only its rim and lit edges are drawn (no backdrop filter, see above) */}
          {at && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 [perspective:1400px]">
              <motion.div style={{ width: slabW, height: slabH, borderRadius: slabR, transform: slabMove, transformOrigin: slabOrigin, opacity: slabOpacity }} className="absolute left-0 top-0 overflow-hidden will-change-transform">
                <span className="slab-edge absolute inset-0 rounded-[inherit]" />
              </motion.div>
            </div>
          )}
        </motion.div>
        {/* Scroll distance the story plays over */}
        <div aria-hidden="true" className="h-[200svh]" />
      </div>
      {children}
      <Edge at="bottom" />
    </section>
  );
}
