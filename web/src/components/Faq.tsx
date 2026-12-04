"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

// Owners' questions as an accordion (after MISC, ad.boutique and The Web Alchemist), one open at a time.
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  return (
    <ul className="border-b border-ink/15">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q} className="border-t border-ink/15">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group flex min-h-[64px] w-full items-center justify-between gap-6 py-6 text-left text-xl font-extrabold text-navy md:text-2xl"
              >
                {it.q}
                <Plus className={`h-6 w-6 shrink-0 transition-transform duration-500 ease-[var(--ease-bounce)] ${on ? "rotate-45" : "group-hover:rotate-90"}`} aria-hidden="true" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`faq-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-8 text-lg leading-relaxed text-slate">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
