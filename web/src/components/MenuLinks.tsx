"use client";
import Link from "next/link";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, useVelocity } from "framer-motion";
import { useEffect, useRef } from "react";

// The menu's big links. One clear glass capsule lies behind the hovered (or keyboard-focused) link and runs between them
// like a drop, stretching as it moves; at rest it sits on the current page, if that is one of these.
const spring = { type: "spring", stiffness: 320, damping: 30 } as const;

type Props = {
  links: { label: string; href: string }[];
  on: string | null; // the link the capsule is on
  shown: boolean;
  isActive: (href: string) => boolean;
  onPick: (href: string | null) => void;
  onGo: (href: string) => () => void;
  firstRef: React.RefObject<HTMLAnchorElement | null>;
};

export function MenuLinks({ links, on, shown, isActive, onPick, onGo, firstRef }: Props) {
  const reduce = useReducedMotion();
  const list = useRef<HTMLUListElement>(null);
  const there = useRef(false); // the capsule is in view, so it runs to the next link instead of appearing on it
  const y = useMotionValue(0), width = useMotionValue(0), height = useMotionValue(0);
  const speed = useVelocity(y);
  const scaleY = useTransform(speed, (v) => (reduce ? 1 : 1 + Math.min(Math.abs(v) / 5000, 0.22)));
  const scaleX = useTransform(scaleY, (v) => 1 - (v - 1) * 0.35);
  const index = links.findIndex((l) => l.href === on);

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const place = (run: boolean) => {
      const li = ul.querySelectorAll("li")[index];
      if (!li) return;
      const to = [[y, li.offsetTop], [width, (li.firstElementChild as HTMLElement).offsetWidth], [height, li.offsetHeight]] as const;
      to.forEach(([value, n]) => (run ? animate(value, n, spring) : value.jump(n)));
    };
    place(there.current && !reduce);
    there.current = shown && index >= 0;
    let first = true; // an observer reports once as it starts
    const ro = new ResizeObserver(() => { if (first) first = false; else place(false); });
    ro.observe(ul);
    return () => ro.disconnect();
  }, [index, shown, reduce, y, width, height]);

  return (
    <motion.ul
      ref={list}
      onMouseLeave={() => onPick(null)}
      className="relative -ml-4 md:-ml-7"
      initial="hide"
      animate={shown ? "show" : "hide"}
      variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: reduce ? 0 : 0.35 } }, hide: {} }}
    >
      <motion.span
        aria-hidden="true"
        style={{ y, width, height, scaleX, scaleY }}
        animate={{ opacity: shown && index >= 0 ? 1 : 0 }}
        transition={{ duration: 0.25, delay: shown && !there.current && !reduce ? 0.1 : 0 }}
        className="drop absolute left-0 top-0 rounded-full"
      />
      {links.map((l, i) => (
        <motion.li key={l.href} variants={{ hide: { opacity: 0, y: reduce ? 0 : 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}>
          <Link
            ref={i === 0 ? firstRef : undefined}
            href={l.href}
            onClick={onGo(l.href)}
            onMouseEnter={() => onPick(l.href)}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) onPick(l.href); }}
            onBlur={() => { if (on === l.href) onPick(null); }} // not when the pointer has since picked another
            aria-current={isActive(l.href) ? "page" : undefined}
            className="relative flex w-fit items-baseline gap-4 rounded-full px-4 pb-[.14em] pt-[.08em] font-display text-[clamp(2.6rem,7vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight md:px-7"
          >
            <span className="font-mono text-sm font-medium tracking-normal">{String(i + 1).padStart(2, "0")}</span>
            <span>{l.label}{isActive(l.href) && <Here className="ml-[.07em] h-[.16em] w-[.16em]" />}</span>
          </Link>
        </motion.li>
      ))}
    </motion.ul>
  );
}

/** Marks the page you are on, like the full stop in the wordmark. */
export function Here({ className }: { className: string }) {
  return <span aria-hidden="true" className={`inline-block rounded-full bg-sand ${className}`} />;
}
