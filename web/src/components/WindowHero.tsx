"use client";
import { easeInOut, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef } from "react";
import { Button } from "./Button";
import { Index } from "./Section";
import { usePinProgress } from "@/lib/usePinProgress";
import { smoothScroll } from "@/lib/lenis";

// Painted after the page is up
const SampleSiteCanvas = dynamic(() => import("./SampleSiteCanvas"), { ssr: false });

// Dark hero under a spotlight. A browser window on the sample café site leans back under the headline; as you scroll
// it rises, straightens and grows to most of the screen (never all of it), then the café site scrolls inside it, and
// the pin lets go so the window moves on with the page into the next section (children). Everything follows the scroll
// through a spring; only transform and opacity change per frame. A still and complete page under reduced motion.

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const TILT = 24; // degrees the window leans back at the start
const BAR = 44; // browser bar height, px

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
  //   0.02 → 0.18  headline out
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
  const headOpacity = useTransform(p, [0.02, 0.18], [1, 0]);
  const headY = useTransform(p, [0.02, 0.18], [0, -60]);
  const headVisibility = useTransform(headOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));

  // Jump past the scroll story to where the window has finished
  const skipIntro = () => {
    const el = pin.current;
    if (!el) return;
    const end = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight - window.innerHeight;
    smoothScroll.lenis?.scrollTo(end, { immediate: true, force: true });
    window.scrollTo(0, end);
  };

  const headline = (
    <motion.div style={reduce ? undefined : { opacity: headOpacity, y: headY, visibility: headVisibility }} className={`container-x ${reduce ? "relative pt-32" : "absolute inset-x-0 top-[14svh] z-20 md:top-[16svh]"}`}>
      <Index n="00" label="Websites for local businesses · Metro Manila" className="text-mist" />
      <h1 className="hero-type mt-8 max-w-[11ch] md:max-w-[13ch]">We build your website first.</h1>
      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-mist">Free homepage preview for Metro Manila businesses. Pay if you like it.</p>
          <p className="index mt-5 text-paper"><span className="text-signal">●</span>&nbsp; From ₱8,000 · live in 1–2 weeks</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href="/start-project">Get my free preview</Button>
          {!reduce && (
            <button type="button" onClick={skipIntro} className="index min-h-[44px] text-mist underline decoration-mist/40 underline-offset-[6px] transition-colors hover:text-paper">
              Skip the intro
            </button>
          )}
        </div>
      </div>
    </motion.div>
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
          <div aria-hidden="true" className={windowBox}>
            {bar}
            <div style={{ paddingTop: BAR }}><SampleSiteCanvas /></div>
          </div>
        </div>
        {children}
      </section>
    );

  return (
    <section className="relative bg-ink text-paper on-dark" id="intro" aria-label="Intro">
      <div ref={pin} className="relative">
        <motion.div ref={stage} style={{ y: lift }} className="sticky top-0 h-[100svh] overflow-hidden">
          {/* Spotlight: the stage drops toward black away from the middle, with a warm glow and two soft beams */}
          <motion.div style={{ opacity: lights }} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [--sx:45vw] [--sy:32svh] md:[--sx:34vw] md:[--sy:32svh]">
            {/* The pool of light: a vignette just big enough to cover the screen wherever the spot is, moved as a whole (a transform, no repaint). Kept small, and the beams are soft gradients rather than blur filters, because the open menu turns the whole page and every layer on screen is redrawn each frame */}
            <motion.div style={{ transform: spot }} className="absolute left-0 top-0">
              <div className="absolute left-0 top-0 h-[140svh] w-[140vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_34%_45%_at_50%_50%,transparent_0%,rgba(5,6,7,0.55)_60%,rgba(5,6,7,0.92)_100%)]" />
              <div className="absolute left-0 top-0 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,224,170,0.16),rgba(255,182,39,0.3)_30%,rgba(255,182,39,0.08)_60%,transparent)]" />
            </motion.div>
            <div className="absolute -top-[25%] left-[34%] h-[150%] w-[22vw] rotate-[22deg] bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,rgba(238,241,242,0.14),transparent_72%)]" />
            <div className="absolute -top-[25%] left-[52%] h-[150%] w-[10vw] rotate-[22deg] bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,rgba(238,241,242,0.1),transparent_65%)]" />
          </motion.div>
          {/* The window, centred once flat; it starts low, leaning back, just its top showing at the bottom of the screen */}
          <div className="absolute inset-0 flex items-center justify-center pt-[6svh] [perspective:1400px] [--y0:63svh] md:[--y0:67svh]">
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
          <motion.p style={{ opacity: caption }} className="index absolute inset-x-0 bottom-[3svh] text-center text-mist">
            <span className="text-signal">●</span>&nbsp; A sample homepage, the kind we build you first
          </motion.p>
          {headline}
        </motion.div>
        {/* Scroll distance the story plays over */}
        <div aria-hidden="true" className="h-[200svh]" />
      </div>
      {children}
    </section>
  );
}
