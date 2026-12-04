"use client";
import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { Button } from "./Button";
import { Index } from "./Section";
import { softPin, usePinProgress } from "@/lib/usePinProgress";
import { smoothScroll } from "@/lib/lenis";

// The phone (and the sample site on its screen) loads after the page is up.
const PhoneScene = dynamic(() => import("./PhoneScene"), { ssr: false });

// Pinned hero on a dark stage, one scroll story (after the product pages of the Awwwards reference): the phone lies on
// its back under the headline, rises and lights up, the sample café site scrolls while small labels point out what it
// does, then the phone lies back down as the next section (children) fades in, and settles on the line between this
// section and the next. State follows the scroll, soft pin, eased handover, only transform/opacity per frame, a still
// and complete page under reduced motion.

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const smoother = (v: number) => v * v * v * (v * (6 * v - 15) + 10); // eases in and out more gently than smooth
// The story is 450svh long; the phone's own moves keep the scroll length they had at 300svh and the extra goes to the
// site scrolling on its screen. A = a moment near the start, Z = near the end, both written on the old 300svh timeline.
// (Span = story + 0.6 screens of soft pin: 3.6 then, 5.1 now.)
const K = 3.6 / 5.1;
const A = (x: number) => x * K;
const Z = (x: number) => 1 - (1 - x) * K;
const CLOSED_AT = 0.8; // the lying phone sits this far down the first screen (PhoneScene's REST_Y)

// What the labels around the phone point out, while its site scrolls
const NOTES = [
  { n: "A", text: "Your menu, readable on any phone", side: "left", top: "30%", at: 0.38 },
  { n: "B", text: "Orders and bookings come straight to you", side: "right", top: "44%", at: 0.46 },
  { n: "C", text: "Found on Google Maps, open hours included", side: "left", top: "62%", at: 0.54 },
] as const;

export function PhoneHero({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { p: raw, lift, reduce, top, geo } = usePinProgress(ref, 1, stage);
  // The phone follows the scroll with a little weight, so a flick or a stop never turns it with a jolt
  const p = useSpring(raw, { stiffness: 80, damping: 22, restDelta: 0.0001 });

  // Timeline (p 0 → 1)
  //   0    → 0.30  the phone wakes, rises and turns to face you
  //   0.34 → 0.66  the sample site scrolls; the labels come in and go
  //   0.70 → 0.86  the screen goes off and the phone lies back down while the next section fades in
  //   then the line between this section and the next rises to meet the phone and carries it off (eased pick-up)
  const toOpen = useTransform(p, (v) => smooth(clamp(v / A(0.3))));
  const toRest = useTransform(p, (v) => smooth(clamp((v - Z(0.7)) / (Z(0.86) - Z(0.7)))));
  // The glide, in screen space: once the phone lies down it holds its spot while the line between this section and the
  // next rises towards it, then the line picks it up (a soft minimum, so it eases from still to the page's speed).
  const glideY = useTransform(() => {
    const t = top.get();
    const { E, span, range, vh, stageH } = geo.current;
    const F = 0.3 * vh;
    const from = Math.max(E - Z(0.86) * span, F - range);
    if (t >= from) return 0;
    const stageTop = Math.min(Math.max(t, 0), t + range) + lift.get(); // where the sticky stage is on screen
    const line = stageTop + stageH;
    const held = softPin(from, range + from, E, F) + CLOSED_AT * vh; // the phone's spot on screen when the hold starts
    const k = 0.22 * vh; // how gradual the pick-up is
    const h = clamp(0.5 + (0.5 * (line - held)) / k);
    const spot = line + (held - line) * h - k * h * (1 - h); // smooth min(held, line)
    return spot - stageTop - CLOSED_AT * vh;
  });
  // lid: how awake the screen is, 0 off → 1 on
  const lid = useTransform(p, (v) => (reduce ? 1 : smooth(clamp((v - A(0.06)) / A(0.24))) * (1 - smooth(clamp((v - Z(0.7)) / (Z(0.86) - Z(0.7)))))));
  const site = useTransform(p, (v) => smoother(clamp((v - A(0.32)) / (Z(0.68) - A(0.32)))));
  const headOpacity = useTransform(p, [A(0.04), A(0.16)], [1, 0]);
  const headY = useTransform(p, [A(0.04), A(0.16)], [0, -60]);
  const headVisibility = useTransform(headOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));
  const backOpacity = useTransform(p, [Z(0.7), Z(0.86)], [0, 1]);
  const hint = useTransform(p, [A(0.3), A(0.36), Z(0.62), Z(0.68)], [0, 0.8, 0.8, 0]);

  // Jump past the scroll story to where the next section is fully uncovered
  const skipIntro = () => {
    const el = ref.current;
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
        <p className="max-w-md text-lg leading-relaxed text-mist">Free homepage preview for Metro Manila businesses. Pay if you like it.</p>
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

  if (reduce)
    return (
      <section ref={ref} className="relative bg-ink text-paper on-dark" id="intro" aria-label="Intro">
        {headline}
        <div className="relative mt-6 h-[80svh]">
          <PhoneScene still lid={lid} toOpen={toOpen} toRest={toRest} site={site} />
        </div>
        {children}
      </section>
    );

  return (
    // z-10: the resting phone hangs over the top of the next section
    <section ref={ref} className="relative z-10 bg-ink text-paper on-dark" id="intro" aria-label="Intro">
      <motion.div ref={stage} style={{ y: lift }} className="sticky top-0 min-h-[100svh]">
        {/* Back: the next section, faded in behind the phone as it lies down; bottom space for the phone to settle in */}
        <motion.div style={{ opacity: backOpacity }} className="relative flex min-h-[100svh] items-center pb-[24svh]">
          {children}
        </motion.div>
        {/* Front: the phone, one screen tall; after it lies down it slides down as a whole (the glide) */}
        <motion.div style={{ y: glideY }} className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]">
          {/* Light behind the phone, after the Awwwards references (Ironflow's heat, Andrew's beams): a warm glow and two
              soft beams that come up as the screen wakes and go as it lies down */}
          <motion.div style={{ opacity: lid }} aria-hidden="true" className="absolute inset-0 overflow-hidden">
            {/* Spotlight: everything away from the phone drops toward black */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_42%_58%_at_50%_50%,transparent_0%,rgba(5,6,7,0.55)_60%,rgba(5,6,7,0.92)_100%)]" />
            <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,182,39,0.34),rgba(255,182,39,0.09)_55%,transparent)]" />
            <div className="absolute -top-[25%] left-[34%] h-[150%] w-[14vw] rotate-[22deg] bg-[linear-gradient(180deg,rgba(238,241,242,0.16),transparent_72%)] blur-2xl" />
            <div className="absolute -top-[25%] left-[52%] h-[150%] w-[6vw] rotate-[22deg] bg-[linear-gradient(180deg,rgba(238,241,242,0.12),transparent_65%)] blur-xl" />
          </motion.div>
          <PhoneScene lid={lid} toOpen={toOpen} toRest={toRest} site={site} />
          <motion.p style={{ opacity: hint }} className="index absolute inset-x-0 bottom-[5svh] text-center text-mist">Drag the phone to turn it</motion.p>
          {NOTES.map((note) => (
            <Note key={note.n} p={p} {...note} at={A(0.32) + ((note.at - 0.32) / 0.36) * (Z(0.68) - A(0.32))} />
          ))}
        </motion.div>
        {headline}
      </motion.div>
      {/* Scroll distance the story plays over: long enough that a quick scroll still shows the site */}
      <div aria-hidden="true" className="h-[450svh]" />
    </section>
  );
}

// A small label beside the phone with a hairline pointing at it; in while the site scrolls, out before it lies down
function Note({ p, n, text, side, top, at }: { p: MotionValue<number>; n: string; text: string; side: "left" | "right"; top: string; at: number }) {
  const opacity = useTransform(p, [at, at + 0.06, Z(0.62), Z(0.68)], [0, 1, 1, 0], { ease: smooth });
  const x = useTransform(p, [at, at + 0.08], [side === "left" ? -24 : 24, 0], { ease: smoother });
  return (
    <motion.div
      style={{ opacity, x, top }}
      className={`absolute hidden items-center gap-4 lg:flex ${side === "left" ? "right-[calc(50%+190px)] flex-row" : "left-[calc(50%+190px)] flex-row-reverse"}`}
    >
      <p className="max-w-[15rem] text-sm leading-snug text-paper"><span className="index mb-2 block text-signal">[{n}]</span>{text}</p>
      <span className="h-px w-16 bg-paper/30" />
    </motion.div>
  );
}
