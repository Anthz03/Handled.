"use client";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/lib/data";
import { DemoBadge } from "./DemoBadge";
import { MockupPanel } from "./Mockup";
import { ParallaxFrame, WipeReveal } from "./Motion";

// Image-led work grid (after Deco Code, JanesHaus and Expand): the first project large, the next two
// stacked beside it (the large one stays in view while they pass), every frame soft, with one deep corner that fills out on hover. Each preview wipes in, drifts inside its frame on scroll, and tilts toward the cursor (mouse only).
export function WorkGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-x-10 gap-y-16 lg:grid-cols-[1.55fr_1fr]">
      {items.map((p, i) => <Card key={p.slug} p={p} big={i === 0} />)}
    </div>
  );
}

// The large card's hold (position: sticky) starts and ends dead. This is the shift that rounds both corners off: over
// EASE px of scroll it slows into the hold, and picks up again out of it the same way.
const TOP = 112; // lg:top-28
const EASE = 520;
const ramp = (u: number) => u * u * u - (u * u * u * u) / 2; // distance covered while speeding up smoothly, 0 to 1/2
function holdShift(el: HTMLElement | null) {
  const grid = el?.parentElement;
  if (!el || !grid || !window.matchMedia("(min-width: 1024px)").matches) return 0;
  const room = grid.clientHeight - el.offsetHeight; // how long the hold lasts
  if (room <= 0) return 0;
  const past = TOP - grid.getBoundingClientRect().top, r = Math.min(EASE, room), h = r / 2;
  const eased = past <= -h ? 0 : past < h ? r * ramp((past + h) / r) : past <= room - h ? past : past < room + h ? room - r * ramp((room + h - past) / r) : room;
  return eased - Math.min(room, Math.max(0, past));
}

function Card({ p, big }: { p: Project; big: boolean }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 18 });
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollY } = useScroll();
  const hold = useTransform(scrollY, () => (big && !reduce ? holdShift(ref.current) : 0));
  return (
    <Link
      ref={ref}
      href={`/projects/${p.slug}`}
      className={`group block ${big ? "lg:sticky lg:top-28 lg:row-span-2 lg:self-start" : ""}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <motion.div style={{ y: hold }}>
      <div className="[perspective:1400px]">
        <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} className={`relative overflow-hidden ${p.image ? "aspect-[16/10]" : "aspect-[4/3]"} rounded-2xl md:rounded-bl-[6rem] transition-[border-radius] duration-1000 ease-[var(--ease-jelly)] md:group-hover:rounded-bl-[28px]`}>
          <WipeReveal className="absolute inset-0">
            {/* Screenshots skip the drift and zoom so the whole 16:10 capture stays in frame */}
            {p.image ? (
              <MockupPanel type={p.mock} image={p.image} className="h-full" />
            ) : (
              <ParallaxFrame className="absolute inset-0" amount={0.06}>
                <MockupPanel type={p.mock} className="h-full justify-center bg-steel! px-[11%]!" />
              </ParallaxFrame>
            )}
          </WipeReveal>
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ink text-paper transition-colors duration-500 ease-[var(--ease-bounce)] group-hover:bg-sand group-hover:text-ink">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </motion.div>
      </div>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className={`font-extrabold leading-tight text-paper ${big ? "text-3xl md:text-4xl" : "text-2xl"}`}><span className="cut-hover">{p.title}</span></h3>
          <p className="mt-3 max-w-xl leading-relaxed text-mist">{p.summary}</p>
        </div>
        <DemoBadge dark kind={p.kind} />
      </div>
      </motion.div>
    </Link>
  );
}
