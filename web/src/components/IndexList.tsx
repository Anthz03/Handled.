"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export type IndexItem = { href: string; n: string; title: string; meta?: React.ReactNode; preview?: React.ReactNode };

// Big numbered rows, like the menu's links: a hairline between rows, a yellow rule that draws in on hover, and (on
// devices with a mouse) a preview card that follows the cursor and swaps with the hovered row.
export function IndexList({ items, light }: { items: IndexItem[]; light?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });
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
        x.set(e.clientX - r.left);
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
              className="group relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 md:grid-cols-[5rem_1fr_auto] md:py-9"
            >
              <span className="absolute left-0 top-[-1px] h-px w-0 bg-signal transition-[width] duration-700 ease-[var(--ease-bounce)] group-hover:w-full group-focus-visible:w-full" />
              <span className={`index ${light ? "text-mist" : "text-steel"}`}>[{it.n}]</span>
              <span className={`display-row transition-transform duration-700 ease-[var(--ease-bounce)] group-hover:translate-x-3 ${light ? "text-paper" : "text-navy"}`}>{it.title}</span>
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
        style={{ x: sx, y: sy }}
        animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.92 : 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden h-56 w-80 -translate-x-1/2 -translate-y-[115%] overflow-hidden rounded-2xl shadow-2xl shadow-black/40 lg:block"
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
