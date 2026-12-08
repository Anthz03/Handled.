"use client";
import { motion, useReducedMotion, useScroll, useTransform, useInView, useMotionValue, animate, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { flow } from "./Liquid";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + rise once when scrolled into view. */
export function Reveal({ children, delay = 0, className, y = 24 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its <StaggerItem> children. */
export function Stagger({ children, className, gap = 0.08, as = "div" }: { children: React.ReactNode; className?: string; gap?: number; as?: "div" | "ul" | "ol" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </M>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "li" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
    >
      {children}
    </M>
  );
}

// The cut as a ripple on the 8° line, running half a width past each side so no glyph is clipped
const ripple = (side: 1 | -1) => Array.from({ length: 33 }, (_, i) => {
  const x = -50 + i * 6.25;
  return `${x}% calc(50% + ${(0.1405 * (x - 50) + 0.9 * Math.sin((x / 50) * Math.PI)).toFixed(2)}cqw ${side < 0 ? "-" : "+"} var(--kerf, -.5px))`;
});
const CUT_TOP = `polygon(-50% calc(-50% - 30cqw), 150% calc(-50% - 30cqw), ${ripple(-1).reverse().join(", ")})`;
const CUT_BOTTOM = `polygon(${ripple(1).join(", ")}, 150% calc(150% + 30cqw), -50% calc(150% + 30cqw))`;

/**
 * Headline sliced along the menu's 8° diagonal. Its halves start apart, slide along the cut and lock, on load or
 * (inView) when scrolled to; with --kerf set, a line of the cut stays visible. `split` (0 up, in % of its width) drives them apart
 * again, opening a gap across the cut as they slide.
 */
export function CutText({ children, inView = false, split }: { children: React.ReactNode; inView?: boolean; split?: MotionValue<number> }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const lock = useMotionValue(7);
  useEffect(() => {
    if (reduce) { lock.set(0); return; }
    if (inView && !seen) return;
    const c = animate(lock, 0, { duration: 1.2, ease: [0.76, 0, 0.24, 1] });
    return () => c.stop();
  }, [inView, seen, reduce, lock]);
  const top = useTransform(() => { const s = split?.get() ?? 0, v = lock.get() + s; return `translate3d(${v}cqw, ${v * 0.1405 - s * 0.6}cqw, 0)`; });
  const bottom = useTransform(() => { const s = split?.get() ?? 0, v = lock.get() + s; return `translate3d(${-v}cqw, ${-v * 0.1405 + s * 0.6}cqw, 0)`; });
  return (
    <span ref={ref} className="relative block [container-type:inline-size]">
      <motion.span className="cut-top" style={{ transform: top, clipPath: CUT_TOP }}>{children}</motion.span>
      <motion.span aria-hidden="true" className="cut-bottom" style={{ transform: bottom, clipPath: CUT_BOTTOM }}>{children}</motion.span>
    </span>
  );
}

/** Moves its children vertically relative to scroll (parallax). speed > 0 moves slower than scroll. */
export function Parallax({ children, speed = 0.2, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}px`, `${-speed * 100}px`]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Frame whose content drifts inside its crop as it scrolls past (slower than the page): for photos. */
export function ParallaxFrame({ children, className = "", amount = 0.08 }: { children: React.ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-amount * 100}%`, `${amount * 100}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={reduce ? undefined : { y, scale: 1 + amount * 2 }} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
}

/** Card wrapper with cursor-following spotlight glow. */
export function Spotlight({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`spotlight ${className}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}

// A wavy front on the menu's slope: above the box when hidden, below it when shown, its wave turning over on the way
const WIPE_HIDE = flow(-24, 9);
const WIPE_SHOW = flow(110, -9);
/** Pours its children in on the menu's slope, a light grey layer running just ahead (as in the menu wipe). */
export function WipeReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  const t = (delay: number) => ({ duration: 1.1, delay, ease: [0.76, 0, 0.24, 1] as const });
  return (
    <motion.div className={className} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div aria-hidden="true" className="absolute inset-0 bg-alu-200" variants={{ hide: { clipPath: WIPE_HIDE }, show: { clipPath: WIPE_SHOW, transition: t(0) } }} />
      <motion.div className="absolute inset-0" variants={{ hide: { clipPath: WIPE_HIDE }, show: { clipPath: WIPE_SHOW, transition: t(0.14) } }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
