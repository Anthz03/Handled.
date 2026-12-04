"use client";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useInView, animate } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";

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

/** Headline whose words slide up from behind a mask: on load, or (inView) when it scrolls into view. */
export function SplitWords({ text, className, accent = [], delay = 0, inView = false }: { text: string; className?: string; accent?: string[]; delay?: number; inView?: boolean }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    // The words start clipped by their masks, so the in-view check watches the visible outer span instead
    <motion.span
      className={className}
      aria-label={text}
      initial={reduce ? false : "hidden"}
      {...(inView ? { whileInView: "shown", viewport: { once: true, amount: 0.5 } } : { animate: "shown" })}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
            <motion.span
              className={`inline-block ${accent.includes(w) ? "text-brand" : ""}`}
              variants={{ hidden: { y: "105%" }, shown: { y: 0, transition: { duration: 0.9, delay: delay + i * 0.05, ease } } }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.span>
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

/** Thin brand-coloured bar at the top showing page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-signal" aria-hidden="true" />;
}

/** Counts up to a number when visible. */
export function CountUp({ to, className, pad = true }: { to: number; className?: string; pad?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref} className={className}>{pad ? String(v).padStart(2, "0") : v}</span>;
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

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
/** Mono label that decodes left to right, terminal style, the first time it is fully in view (~0.6s). */
export function DecodeText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 1 });
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 600);
      const fixed = Math.floor(k * text.length);
      setShown([...text].map((c, i) => (i < fixed || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, text]);
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

// The menu's diagonal edge (sloping down to the right), as a clip-path: above the box when hidden, below it when shown
const WIPE_HIDE = "polygon(0% 0%, 100% 0%, 100% 0%, 0% -16%)";
const WIPE_SHOW = "polygon(0% 0%, 100% 0%, 100% 116%, 0% 100%)";
/** Uncovers its children along the menu's diagonal, a light grey band running just ahead (as in the menu wipe). */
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

/** Letters that rise into place one after another, once in view (the footer wordmark). */
export function RiseLetters({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span className="inline-block" initial={reduce ? false : "hide"} whileInView="show" viewport={{ once: true, amount: 0.4 }}>
      {[...text].map((c, i) => (
        <motion.span key={i} className="inline-block" variants={{ hide: { y: "45%", opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 1.2, delay: i * 0.06, ease } } }}>
          {c}
        </motion.span>
      ))}
    </motion.span>
  );
}
