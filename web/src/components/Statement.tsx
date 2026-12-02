"use client";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

// A sentence that lights up word by word as it scrolls through the view (after the Awwwards Site of the Day, Casa
// Momo). Shown fully lit under reduced motion.
export function Statement({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} from={i / words.length} to={(i + 1) / words.length} still={!!reduce}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({ p, from, to, still, children }: { p: MotionValue<number>; from: number; to: number; still: boolean; children: string }) {
  const opacity = useTransform(p, [from, to], [0.16, 1]);
  return (
    <motion.span style={still ? undefined : { opacity }} className="inline-block whitespace-pre">
      {children}{" "}
    </motion.span>
  );
}
