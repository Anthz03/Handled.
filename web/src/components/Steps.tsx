"use client";
import { motion, useReducedMotion } from "framer-motion";

// How it works as cards on a track (after Deco Code's and Tovmach's process rows): a hairline draws across the top as
// it comes into view and each step's dot lights up in turn.
export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <motion.ol initial={reduce ? false : "hide"} whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative grid gap-6 pt-10 md:grid-cols-3 md:gap-8">
      <span aria-hidden="true" className="absolute left-0 right-0 top-[5px] hidden h-px bg-ink/15 md:block" />
      <motion.span
        aria-hidden="true"
        className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-ink md:block"
        variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, ease } } }}
      />
      {steps.map((st, i) => (
        <motion.li
          key={st.title}
          variants={{ hide: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.25 + i * 0.35, ease } } }}
          className="group relative"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -top-10 left-0 hidden h-[11px] w-[11px] rounded-full border border-ink bg-paper md:block"
            variants={{ hide: { backgroundColor: "#eef1f2" }, show: { backgroundColor: "#ffb627", transition: { duration: 0.4, delay: 0.35 + i * 0.5 } } }}
          />
          <div className="h-full rounded-2xl border border-ink/15 bg-white/60 p-8 transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-bounce)] hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_24px_48px_-28px_rgba(31,36,38,0.45)] md:p-10">
            <p className="index text-steel">Step {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-10 text-2xl font-extrabold leading-tight text-navy md:text-[1.75rem]">{st.title}</h3>
            <p className="mt-4 leading-relaxed text-slate">{st.body}</p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
