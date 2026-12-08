"use client";
import Link from "next/link";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

// The main "free preview" button: a smoky glass vessel with sand-coloured liquid in it, its surface a wave on
// the menu's slope. The label is drawn twice, off-white on the glass and charcoal on the liquid, so it reads at any level.
// It pours to full once seen, or follows `level` (0 to 1). Hover, focus and touch fill it, with a slosh.
type Props = {
  href: string;
  children: React.ReactNode;
  level?: MotionValue<number>;
  slope?: number; // how far the surface drops across the button, in % of its height (8° at its usual width)
  clip?: MotionValue<string>; // outline of the liquid's vessel when the glass is drawn by someone else (GlassBar)
  className?: string;
  tabIndex?: number;
  onClick?: () => void;
};

export function Pour({ href, children, level, slope = 60, clip, className = "", tabIndex, onClick }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const active = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const goal = useMotionValue(0);
  const fill = useSpring(goal, { stiffness: 60, damping: 11 });

  const sync = useCallback(() => goal.set(active.current ? 1 : level ? level.get() : seen ? 1 : 0), [goal, level, seen]);
  useEffect(() => { sync(); return level?.on("change", sync); }, [level, sync]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const stir = () => {
    if (active.current) return;
    active.current = true;
    clearTimeout(timer.current);
    // Already full: dip first, so there is something to slosh
    if (fill.get() > 0.9) { goal.set(0.6); timer.current = setTimeout(sync, 170); } else sync();
  };
  const settle = () => { active.current = false; clearTimeout(timer.current); sync(); };

  // The surface: a soft swell on the slope plus a wave as tall as the liquid is far from its level (none at rest)
  const liquid = useTransform(() => {
    const f = reduce ? 1 : fill.get(), wave = reduce ? 0 : (goal.get() - f) * 34;
    const pts = Array.from({ length: 25 }, (_, i) => {
      const x = i / 24;
      return `${(x * 100).toFixed(1)}% ${(100 - f * (100 + slope) + slope * x * x * (3 - 2 * x) + wave * Math.sin(x * 7 + f * 9)).toFixed(2)}%`;
    });
    return `polygon(${pts.join(",")},100% 101%,0% 101%)`;
  });

  return (
    <Link
      ref={ref}
      href={href}
      tabIndex={tabIndex}
      onClick={onClick}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") stir(); }}
      onPointerLeave={settle}
      onPointerDown={stir}
      onFocus={stir}
      onBlur={settle}
      className={`pour relative inline-flex select-none whitespace-nowrap font-bold text-paper ${clip ? "" : "glass overflow-hidden rounded-full"} ${className}`}
    >
      <span className="pour-label">{children}</span>
      <motion.span aria-hidden="true" style={clip ? { clipPath: clip } : undefined} className="absolute inset-y-0 left-0 right-[calc(var(--over,0px)*-1)]">
        <motion.span style={{ clipPath: liquid }} className="absolute inset-0 bg-sand text-ink">
          <span className="pour-label w-auto absolute inset-y-0 left-0 right-[var(--over,0px)]">{children}</span>
        </motion.span>
      </motion.span>
      {!clip && <span aria-hidden="true" className="glass-edge absolute inset-0 rounded-full" />}
    </Link>
  );
}
