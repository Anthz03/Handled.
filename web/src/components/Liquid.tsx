"use client";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useRef } from "react";

const N = 24;
const steps = Array.from({ length: N + 1 }, (_, i) => i / N);

/** Clip for a pour: covers the box down to a tilted, wavy front `y`% from the top. Two of them can be animated between. */
export const flow = (y: number, wave: number) =>
  `polygon(0% 0%, 100% 0%, ${[...steps].reverse().map((x) => `${(x * 100).toFixed(1)}% ${(y + 14 * x + wave * Math.sin(x * 2 * Math.PI)).toFixed(2)}%`).join(", ")})`;

// The edge of a dark section: the menu's slope as the surface of a liquid. A page-coloured shape laid over the section
// (so nothing big is clipped) whose curve sloshes with the scroll speed and settles.
export const surface = (slosh: number) =>
  steps.map((x) => {
    const s = x * x * (3 - 2 * x);
    return `${(x * 100).toFixed(2)} ${(11 + 78 * (0.3 * x + 0.7 * s) + slosh * Math.sin(x * 3 * Math.PI)).toFixed(2)}`;
  }).join("L");

export function Edge({ at, className = "" }: { at: "top" | "bottom"; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const near = useInView(ref, { margin: "20% 0px" });
  const { scrollY } = useScroll();
  const speed = useTransform(useVelocity(scrollY), [-2200, 2200], [-10, 10]); // clamped, so the curve stays in its box
  const slosh = useSpring(speed, { stiffness: 55, damping: 7 });
  const d = useTransform(() => {
    const v = Math.max(-10, Math.min(10, slosh.get()));
    const line = surface(near && !reduce ? v : 0);
    return at === "top" ? `M0 -2L${line}L100 -2Z` : `M0 102L${line}L100 102Z`;
  });
  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 h-[var(--cut)] w-full overflow-visible fill-paper ${at === "top" ? "top-0" : "bottom-0"} ${className}`}>
      <motion.path d={d} />
    </svg>
  );
}
