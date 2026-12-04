"use client";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { DemoBadge } from "./DemoBadge";
import { MockupPanel } from "./Mockup";
import { ParallaxFrame, WipeReveal } from "./Motion";

// Image-led work grid (after Deco Code, JanesHaus and Expand): one card per project, three across. Each
// preview wipes in, drifts inside its frame on scroll, and tilts toward the cursor (mouse only).
export function WorkGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => <Card key={p.slug} p={p} />)}
    </div>
  );
}

function Card({ p }: { p: Project }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 18 });
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="group block"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <div className="[perspective:1400px]">
        <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <WipeReveal className="absolute inset-0">
            <ParallaxFrame className="absolute inset-0" amount={0.06}>
              <MockupPanel type={p.mock} className="h-full justify-center" />
            </ParallaxFrame>
          </WipeReveal>
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </motion.div>
      </div>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="index text-mist">{p.category}</p>
          <h3 className="mt-3 text-2xl font-extrabold leading-tight text-paper">{p.title}</h3>
          <p className="mt-3 max-w-xl leading-relaxed text-mist">{p.summary}</p>
        </div>
        <DemoBadge dark kind={p.kind} />
      </div>
    </Link>
  );
}
