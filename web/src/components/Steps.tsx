"use client";
import { motion, useReducedMotion } from "framer-motion";

// How it works as one slab: the free step is open, and the dark plate slides in from the right along the menu's angle
// and stops where paying can start. Stacked on phones, where the dark half has the diagonal as its top edge.
const ease = [0.76, 0, 0.24, 1] as const;

export function Steps({ steps }: { steps: { pay: string; when: string; title: string; body: string }[] }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : "hide"} whileInView="show" viewport={{ once: true, amount: 0.3 }} className="relative isolate border-y border-ink/15 md:border-r">
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-ink md:block"
        variants={{
          hide: { clipPath: "polygon(62% 0%, 100% 0%, 100% 100%, 54% 100%)" },
          show: { clipPath: "polygon(34% 0%, 100% 0%, 100% 100%, 28.5% 100%)", transition: { duration: 1.3, ease } },
        }}
      />
      <ol className="md:grid md:min-h-[30rem] md:grid-cols-3">
      {steps.map((st, i) => (
        <li
          key={st.title}
          className={`flex flex-col justify-between gap-16 py-10 md:p-10 ${i ? "max-md:-mx-5 max-md:bg-ink max-md:px-5 text-paper on-dark" : "text-navy md:pl-0"} ${i === 1 ? "max-md:pt-[calc(var(--cut)+2rem)] max-md:[clip-path:polygon(0_0,100%_var(--cut),100%_100%,0_100%)]" : ""}`}
        >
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
