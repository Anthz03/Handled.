"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// The whole job drawn to scale: one leaning bar per day, filled in as you scroll, so the free fixes visibly outlast
// the build. Days are the slow end of what we quote for a one-page site.
const parts = [
  { days: 2, range: "Days 1–2", title: "Free preview", body: "We design your homepage within 1–2 business days.", bar: "bg-sand" },
  { days: 14, range: "Then up to 2 weeks", title: "The build", body: "A one-page site usually takes one to two weeks, with two rounds of revisions.", bar: "bg-ink" },
  { days: 30, range: "The next 30 days", title: "Free fixes", body: "Something off after launch? We fix it at no cost.", bar: "bg-steel" },
];
const bars = parts.flatMap((p) => Array.from({ length: p.days }, () => p.bar));

export function DayRule() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 35%"] });
  const clip = useTransform(scrollYProgress, (v) => `inset(-2% ${(1 - v) * 104 - 2}% -2% -2%)`);
  const row = "flex h-32 gap-[2px] px-2 md:h-48 md:gap-1.5 md:px-4";
  return (
    <div ref={ref}>
      <div aria-hidden="true" className="relative">
        <div className={row}>{bars.map((_, i) => <span key={i} className="flex-1 rounded-full -skew-x-8 bg-mist/45" />)}</div>
        <motion.div style={reduce ? undefined : { clipPath: clip }} className={`absolute inset-0 ${row}`}>
          {bars.map((b, i) => <span key={i} className={`flex-1 rounded-full -skew-x-8 ${b}`} />)}
        </motion.div>
      </div>
      <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
        {parts.map((p) => (
          <li key={p.title}>
            <h3 className="flex items-center gap-3 text-2xl font-extrabold text-navy"><span aria-hidden="true" className={`h-6 w-2 rounded-full -skew-x-8 ${p.bar}`} />{p.title}</h3>
            <p className="mt-3 font-semibold text-navy">{p.range}</p>
            <p className="mt-1 max-w-xs leading-relaxed text-slate">{p.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
