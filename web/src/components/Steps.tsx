"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Edge } from "./Liquid";

// How it works as one vessel: the free step is open, and ink flows in from the right on the menu's angle and stops
// where paying can start. Stacked on phones, where the ink's surface is the edge between them.
const ease = [0.76, 0, 0.24, 1] as const;

const tide = (top: number, bottom: number, wave: number) =>
  `polygon(${Array.from({ length: 21 }, (_, i) => { const y = i / 20; return `${(top + (bottom - top) * y + wave * Math.sin(y * 2 * Math.PI)).toFixed(2)}% ${y * 100}%`; }).join(", ")}, 100% 100%, 100% 0%)`;

export function Steps({ steps }: { steps: { pay: string; when: string; title: string; body: string }[] }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : "hide"} whileInView="show" viewport={{ once: true, amount: 0.3 }} className="relative isolate overflow-hidden rounded-2xl border border-ink/15">
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-ink md:block"
        variants={{
          hide: { clipPath: tide(62, 54, 4) },
          show: { clipPath: tide(33, 29, -1.6), transition: { duration: 1.3, ease } },
        }}
      />
      <ol className="md:grid md:min-h-[30rem] md:grid-cols-3">
      {steps.map((st, i) => (
        <li
          key={st.title}
          className={`flex flex-col justify-between gap-16 px-6 py-10 md:p-10 ${i ? "max-md:bg-ink text-paper on-dark" : "text-navy"} ${i === 1 ? "relative max-md:pt-[calc(var(--cut)+2rem)]" : ""}`}
        >
          {i === 1 && <Edge at="top" className="-mt-px md:hidden" />}
          <p className="font-display text-7xl font-black leading-none tracking-[-0.04em] lg:text-8xl">
            {st.pay}<span className={`mt-2 block text-base font-semibold tracking-normal ${i ? "text-sand" : "text-steel"}`}>{st.when}</span>
          </p>
          <div className="md:min-h-[10.5rem]">
            <h3 className="text-2xl font-extrabold leading-tight md:text-[1.75rem]">{st.title}</h3>
            <p className={`mt-3 leading-relaxed ${i ? "text-mist" : "text-slate md:max-w-[17rem]"}`}>{st.body}</p>
          </div>
        </li>
      ))}
      </ol>
    </motion.div>
  );
}
