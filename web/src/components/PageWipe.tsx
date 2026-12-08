"use client";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { surface } from "./Liquid";

// The change between pages: a charcoal pour on the menu's slope comes down over the old page (and the menu, if a link in
// it was used), the page is swapped behind it, and it runs off the bottom. A light band rides both fronts, so it shows on
// dark pages too. One tall shape that only moves (a transform), never redrawn. The browser's Back button swaps the page by
// itself, so there it plays the second half only. A short fade under reduced motion.
const IN = 0.42, OUT = 0.5;
const GIVE_UP = 8000; // ms: uncover even if the new page never came

export function PageWipe() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = !!useReducedMotion();
  const v = useMotionValue(-1); // -1 above the screen, 0 covering it, 1 below it
  const [busy, setBusy] = useState(false);
  const [late, setLate] = useState(false); // covered and still waiting for the page
  const going = useRef(false);
  const last = useRef(pathname);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const y = useTransform(v, (n) => (reduce ? "0%" : `${n * 100}%`));
  const opacity = useTransform(v, (n) => (reduce ? 1 - Math.abs(n) : 1));

  const uncover = useRef(() => {});
  useEffect(() => {
    uncover.current = () => {
      timers.current.forEach(clearTimeout);
      setLate(false);
      animate(v, 1, { duration: reduce ? 0.2 : OUT, ease: [0.3, 0, 0.2, 1] }).then(() => { v.set(-1); going.current = false; setBusy(false); });
    };
  }, [v, reduce]);

  // Links to another page wait for the cover. Caught before Next's own handler, which leaves a prevented click alone
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const to = new URL(a.href);
      if (to.origin !== location.origin || to.pathname === location.pathname) return;
      e.preventDefault();
      if (going.current) return;
      going.current = true;
      const href = to.pathname + to.search + to.hash;
      router.prefetch(href);
      setBusy(true);
      animate(v, 0, { duration: reduce ? 0.15 : IN, ease: [0.5, 0, 0.5, 1] }).then(() => {
        timers.current = [setTimeout(() => setLate(true), 500), setTimeout(() => uncover.current(), GIVE_UP)];
        router.push(href);
      });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router, v, reduce]);

  // The new page is in place: give it two frames to draw, then uncover it
  useLayoutEffect(() => {
    if (pathname === last.current) return;
    last.current = pathname;
    going.current = true;
    v.stop();
    v.set(0);
    setBusy(true);
    requestAnimationFrame(() => requestAnimationFrame(() => uncover.current()));
  }, [pathname, v]);

  return (
    <div aria-hidden="true" className={`fixed inset-0 z-[100] overflow-hidden ${busy ? "" : "invisible"}`}>
      <motion.div style={{ y, opacity }} className="absolute inset-x-0 -bottom-(--e) -top-(--e) flex flex-col will-change-transform [--e:max(var(--cut),18svh)]">
        <Front at="top" />
        <div className="relative -my-px flex-1 bg-ink">
          <span className={`absolute inset-0 grid place-items-center font-display text-3xl font-extrabold text-paper transition-opacity duration-300 ${late ? "" : "opacity-0"}`}><span>{site.shortName}<span className="text-sand">.</span></span></span>
        </div>
        <Front at="bottom" />
      </motion.div>
    </div>
  );
}

function Front({ at }: { at: "top" | "bottom" }) {
  const far = at === "top" ? 120 : -20; // the side the body is on, and into it: the band is shifted out by 15
  const area = (slosh: number) => `M0 ${far}L${surface(slosh)}L100 ${far}Z`;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-(--e) w-full shrink-0 overflow-visible">
      <path d={area(7)} transform={`translate(0 ${at === "top" ? -15 : 15})`} className="fill-mist" />
      <path d={area(-4)} className="fill-ink" />
    </svg>
  );
}
