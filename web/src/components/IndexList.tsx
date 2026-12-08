"use client";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export type IndexItem = { href: string; title: string; meta?: React.ReactNode; preview?: React.ReactNode };

// Big rows, like the menu's links: a hairline between rows, a title that slides apart on the cut on hover, and (on
// devices with a mouse) a preview card that follows the cursor down the right side, clear of the titles, and swaps with the hovered row.
export function IndexList({ items, light }: { items: IndexItem[]; light?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const y = useMotionValue(0);
  const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });
  // The preview stretches as it moves, like a drop, and settles round
  const reduce = useReducedMotion();
  const speed = useVelocity(sy);
  const stretch = useTransform(speed, (v) => (reduce ? 0 : Math.min(Math.abs(v) / 8000, 0.16)));
  const scaleY = useTransform(stretch, (v) => 1 + v), scaleX = useTransform(stretch, (v) => 1 - v * 0.7);
  const line = light ? "border-paper/10" : "border-ink/15";
  // A still cursor over a scrolling page sends no leave event, so hide the preview on any scroll
  useEffect(() => {
    const hide = () => setActive(null);
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, []);

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className={`border-b ${line}`}>
        {items.map((it, i) => (
          <li key={it.href} className={`border-t ${line}`}>
            <Link
              href={it.href}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(null)}
              className="group relative grid grid-cols-[1fr_auto] items-baseline gap-4 py-7 md:py-9"
            >
              <span className={`display-row ${light ? "text-paper" : "text-navy"}`}><span className="cut-hover">{it.title}</span></span>
              <span className={`flex items-center gap-4 ${light ? "text-mist" : "text-steel"}`}>
                {it.meta && <span className="hidden text-sm md:inline">{it.meta}</span>}
                <ArrowUpRight className="h-6 w-6 transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:rotate-45" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {/* Cursor preview */}
      <motion.div
        aria-hidden="true"
        style={{ y: sy, scaleX, scaleY }}
        animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.92 : 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-[60%] top-0 z-10 hidden h-64 w-[22rem] -translate-y-1/2 overflow-hidden rounded-[3.5rem] lg:block"
      >
        {items.map((it, i) => (
          <motion.div key={it.href} className="absolute inset-0" animate={{ opacity: active === i ? 1 : 0 }} transition={{ duration: 0.25 }}>
            {it.preview}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
