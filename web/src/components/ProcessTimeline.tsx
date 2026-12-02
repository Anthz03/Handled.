"use client";
import { motion, useReducedMotion } from "framer-motion";
import { process } from "@/lib/data";

// The delivery steps as an index: a hairline, the step number in mono, the title large. Rows rise in as they scroll in.
export function ProcessTimeline({ details, light }: { details?: string[][]; light?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <ol>
      {process.map((p, i) => (
        <motion.li
          key={p.step}
          className={`grid gap-4 border-t py-8 md:grid-cols-[6rem_1fr] md:gap-8 md:py-10 ${light ? "border-paper/10" : "border-ink/15"}`}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={`index pt-2 ${light ? "text-mist" : "text-steel"}`}>[{p.step}]</span>
          <div>
            <h3 className={`text-2xl font-extrabold md:text-3xl ${light ? "text-paper" : "text-navy"}`}>{p.title}</h3>
            <p className={`mt-3 max-w-2xl leading-relaxed ${light ? "text-mist" : "text-slate"}`}>{p.body}</p>
            {details && (
              <p className={`mt-4 text-sm ${light ? "text-mist" : "text-steel"}`}>{details[i].join(" · ")}</p>
            )}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
