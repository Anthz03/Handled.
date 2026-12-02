"use client";
import { motion, useTransform, type MotionValue } from "framer-motion";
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
  const { p, lift, reduce, top, geo } = usePinProgress(ref, 1, stage);

  // Timeline (p 0 → 1)
  //   0    → 0.30  the phone wakes, rises and turns to face you
  //   0.34 → 0.66  the sample site scrolls; the labels come in and go
  //   0.70 → 0.86  the screen goes off and the phone lies back down while the next section fades in
  //   then the line between this section and the next rises to meet the phone and carries it off (eased pick-up)
  const toOpen = useTransform(p, (v) => smooth(clamp(v / 0.3)));
  const toRest = useTransform(p, (v) => smooth(clamp((v - 0.7) / 0.16)));
  // The glide, in screen space: once the phone lies down it holds its spot while the line between this section and the
  // next rises towards it, then the line picks it up (a soft minimum, so it eases from still to the page's speed).
  const glideY = useTransform(() => {
    const t = top.get();
    const { E, span, range, vh, stageH } = geo.current;
    const F = 0.3 * vh;
    const from = Math.max(E - 0.86 * span, F - range);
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
  const lid = useTransform(p, (v) => (reduce ? 1 : smooth(clamp((v - 0.06) / 0.24)) * (1 - smooth(clamp((v - 0.7) / 0.16)))));
  const site = useTransform(p, (v) => clamp((v - 0.34) / 0.32));
  const headOpacity = useTransform(p, [0.04, 0.16], [1, 0]);
  const headY = useTransform(p, [0.04, 0.16], [0, -60]);
  const headVisibility = useTransform(headOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));
  const backOpacity = useTransform(p, [0.7, 0.86], [0, 1]);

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
      <section ref={ref} className="relative bg-ink text-paper on-dark" aria-label="Intro">
        {headline}
        <div className="relative mt-6 h-[80svh]">
          <PhoneScene still lid={lid} toOpen={toOpen} toRest={toRest} site={site} />
        </div>
        {children}
      </section>
    );

  return (
    // z-10: the resting phone hangs over the top of the next section
    <section ref={ref} className="relative z-10 bg-ink text-paper on-dark" aria-label="Intro">
      <motion.div ref={stage} style={{ y: lift }} className="sticky top-0 min-h-[100svh]">
        {/* Back: the next section, faded in behind the phone as it lies down; bottom space for the phone to settle in */}
        <motion.div style={{ opacity: backOpacity }} className="relative flex min-h-[100svh] items-center pb-[24svh]">
          {children}
        </motion.div>
        {/* Front: the phone, one screen tall; after it lies down it slides down as a whole (the glide) */}
        <motion.div style={{ y: glideY }} className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]">
          <PhoneScene lid={lid} toOpen={toOpen} toRest={toRest} site={site} />
          {NOTES.map((note) => (
            <Note key={note.n} p={p} {...note} />
          ))}
        </motion.div>
        {headline}
      </motion.div>
      {/* Scroll distance the story plays over */}
      <div aria-hidden="true" className="h-[300svh]" />
    </section>
  );
}

// A small label beside the phone with a hairline pointing at it; in while the site scrolls, out before it lies down
function Note({ p, n, text, side, top, at }: { p: MotionValue<number>; n: string; text: string; side: "left" | "right"; top: string; at: number }) {
  const opacity = useTransform(p, [at, at + 0.04, 0.64, 0.68], [0, 1, 1, 0]);
  const x = useTransform(p, [at, at + 0.06], [side === "left" ? -16 : 16, 0]);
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
