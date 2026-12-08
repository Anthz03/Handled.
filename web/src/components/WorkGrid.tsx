"use client";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { DemoBadge } from "./DemoBadge";
import { MockupPanel } from "./Mockup";
import { ParallaxFrame, WipeReveal } from "./Motion";

// Image-led work grid (after Deco Code, JanesHaus and Expand): the first project large, the next two
// stacked beside it (the large one stays in view while they pass), every frame cut along the menu's diagonal. Each preview wipes in, drifts inside its frame on scroll, and tilts toward the cursor (mouse only).
export function WorkGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-x-10 gap-y-16 lg:grid-cols-[1.55fr_1fr]">
      {items.map((p, i) => <Card key={p.slug} p={p} big={i === 0} />)}
    </div>
  );
}

function Card({ p, big }: { p: Project; big: boolean }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 18 });
  return (
    <Link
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
      <div className="[perspective:1400px]">
        <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} className="relative overflow-hidden transition-[clip-path] duration-700 ease-[var(--ease-bounce)] group-hover:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] aspect-[4/3] [clip-path:polygon(0_0,100%_0,100%_100%,0_81.3%)]">
          <WipeReveal className="absolute inset-0">
            <ParallaxFrame className="absolute inset-0" amount={0.06}>
              <MockupPanel type={p.mock} className="h-full justify-center bg-steel! px-[11%]! pb-[14%]!" />
            </ParallaxFrame>
          </WipeReveal>
          <span className="absolute right-0 top-0 grid h-11 w-11 place-items-center border-b border-l border-paper/15 bg-ink text-paper transition-colors duration-500 ease-[var(--ease-bounce)] group-hover:bg-sand group-hover:text-ink">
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
    </Link>
  );
}
