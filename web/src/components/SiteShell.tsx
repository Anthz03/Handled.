"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { MockupPanel } from "./Mockup";
import { founders, packages } from "@/lib/data";
import { hasEmail, nav, site } from "@/lib/site";
import { smoothScroll } from "@/lib/lenis";

// The site's only navigation: an anchored "Menu" button and a diagonal full-screen menu. The dark menu comes in over
// the page: a diagonal edge (sloping down to the right) sweeps from the top of the screen to the bottom, uncovering the
// menu above it, whose content stays level and drifts down a little into place. Underneath, the page is pushed: it
// turns clockwise, zooming just enough that it always fills the screen, so no gap ever shows. Closing
// sweeps the edge back up. The page is never re-scrolled: it is transformed in place, so sticky and scroll-driven
// sections stay where they were.

const TURN = 8; // degrees: the slope of the sweeping edge, and how far the page underneath turns
const DRIFT = 0.18; // the menu content starts this far up (fraction of the screen) and drifts into place
const EASE = [0.76, 0, 0.24, 1] as const;
const WIPE_LAG = 0.09; // each wipe colour trails the one before by this share of the animation
const WIPES = ["#ffffff", "var(--color-alu-200)", "var(--color-steel)"]; // then the black menu itself
const PRIMARY = ["/services", "/projects", "/pricing", "/team", "/contact"];
const primary = PRIMARY.map((href) => nav.find((n) => n.href === href)!).filter(Boolean);
const secondary = [...nav.filter((n) => !PRIMARY.includes(n.href)), { label: "Process", href: "/process" }];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = !!useReducedMotion();
  const [phase, setPhase] = useState<"closed" | "opening" | "open" | "closing">("closed");
  const [hovered, setHovered] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const wipeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const vpTop = useRef(0); // the viewport's top, in page coordinates, when the menu opened
  const runId = useRef(0);
  const lastPath = useRef(pathname);
  const t = useMotionValue(0); // 0 site in place → 1 menu in place

  const apply = useCallback(() => {
    const page = pageRef.current, panel = panelRef.current; // panel: the menu, in front of the page
    const T = t.get(), H = window.innerHeight, W = document.documentElement.clientWidth;
    const slope = Math.tan((TURN * Math.PI) / 180) * W; // how much lower the edge is at the right than at the left
    if (page) {
      // Only what was on screen moves: clip the page to the viewport it showed when the menu opened
      page.style.clipPath = `inset(${vpTop.current}px 0px ${Math.max(0, page.offsetHeight - vpTop.current - H)}px 0px)`;
      // Pushed: turns clockwise about the screen's centre and zooms just enough to cover all four of the screen's
      // corners, so none of its edges ever comes into view (a turned page's top-right corner sits lower than its
      // top-left, so drifting it down would open a gap there)
      const turn = ((reduce ? 0 : T) * TURN * Math.min(1, (1.3 * W) / H) * Math.PI) / 180;
      const c = Math.cos(turn), sn = Math.sin(turn);
      const zoom = Math.max(c + (H / W) * sn, c + (W / H) * sn);
      page.style.transformOrigin = `${W / 2}px ${vpTop.current + H / 2}px`;
      page.style.transform = reduce ? "" : `rotate(${turn}rad) scale(${zoom})`;
    }
    // The sweeping edge: above the screen at 0 (left end at -slope, right end at 0), below it at 1. Layered wipe: white,
    // light grey and grey bands run ahead of the black menu, each a step behind the last (reversed on close)
    const edge = (k: number) => { const left = k * (H + slope) - slope; return `polygon(0 0, 100% 0, 100% ${left + slope}px, 0 ${left}px)`; };
    const step = (j: number) => Math.min(1, Math.max(0, (T - j * WIPE_LAG) / (1 - 3 * WIPE_LAG)));
    wipeRefs.current.forEach((el, j) => { if (el) el.style.clipPath = reduce ? "polygon(0 0,0 0,0 0)" : edge(step(j)); });
    if (panel) {
      panel.style.clipPath = reduce ? "none" : edge(step(3));
      panel.style.opacity = reduce ? String(T) : "";
    }
    // The header row stays put; the rest drifts down into place
    if (contentRef.current) contentRef.current.style.transform = reduce ? "" : `translateY(${(T - 1) * DRIFT * H}px)`;
  }, [t, reduce]);

  useEffect(() => t.on("change", apply), [t, apply]);

  const open = useCallback(() => {
    if (phase !== "closed" || !pageRef.current) return;
    vpTop.current = window.scrollY - (pageRef.current.getBoundingClientRect().top + window.scrollY);
    setHovered(null);
    setPhase("opening");
  }, [phase]);

  const close = useCallback(async () => {
    if (phase !== "open" && phase !== "opening") return;
    const id = ++runId.current;
    setPhase("closing");
    t.stop();
    await animate(t, 0, { duration: reduce ? 0.2 : 1, ease: EASE });
    if (id === runId.current) setPhase("closed");
  }, [phase, t, reduce]);

  // Opening: the panel is mounted now; set the page up (no visible change yet), then swing
  useLayoutEffect(() => {
    if (phase !== "opening") return;
    const page = pageRef.current!;
    page.style.position = "relative";
    page.style.zIndex = "50"; // under the menu panel
    page.style.willChange = "transform";
    page.inert = true;
    apply();
    const id = ++runId.current;
    animate(t, 1, { duration: reduce ? 0.2 : 1.15, ease: EASE }).then(() => {
      if (id !== runId.current) return;
      setPhase("open");
      firstLinkRef.current?.focus({ preventScroll: true });
    });
  }, [phase, apply, t, reduce]);

  // Closed: hand the page back untouched
  useLayoutEffect(() => {
    if (phase !== "closed") return;
    const page = pageRef.current;
    if (!page) return;
    for (const prop of ["position", "z-index", "background", "will-change", "transform", "transform-origin", "opacity", "clip-path"]) page.style.removeProperty(prop);
    page.inert = false;
  }, [phase]);

  // While the menu is up the page can't scroll (the panel itself can, on short screens); Escape closes
  useEffect(() => {
    if (phase === "closed") return;
    smoothScroll.lenis?.stop();
    const block = (e: Event) => { if (!panelRef.current?.contains(e.target as Node)) e.preventDefault(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); buttonRef.current?.focus(); } };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", onKey);
      smoothScroll.lenis?.start();
    };
  }, [phase, close]);

  // A menu link changed the page: put the new page's top in view (it is off screen, under the menu), then close
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (phase === "closed") return;
    smoothScroll.lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    vpTop.current = 0;
    requestAnimationFrame(() => { apply(); close(); });
  }, [pathname, phase, apply, close]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const go = (href: string) => () => { if (href === pathname) close(); };
  const shown = phase !== "closed";
  const expanded = phase === "open" || phase === "opening";
  const preview = hovered ?? primary.find((l) => isActive(l.href))?.href ?? "/projects";

  return (
    <>
      {/* Wordmark, always on top; inverts against whatever is under it */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[80] mix-blend-difference">
        <div className="container-x flex h-[72px] items-center">
          <Link href="/" onClick={phase === "closed" ? undefined : go("/")} className="pointer-events-auto inline-flex min-h-[44px] items-center font-display text-xl font-extrabold text-paper">
            {site.shortName}<span>.</span>
          </Link>
        </div>
      </div>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (phase === "closed" ? open() : close())}
        aria-expanded={expanded}
        aria-controls="site-menu"
        className="pop-sm fixed right-4 top-4 z-[80] inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-sm font-bold text-ink transition ease-[var(--ease-bounce)] hover:-translate-y-0.5 hover:-rotate-2 active:scale-95 md:right-6 md:top-5"
      >
        {expanded ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
        {expanded ? "Close" : "Menu"}
      </button>

      {shown &&
        WIPES.map((c, j) => (
          <div key={c} ref={(el) => { wipeRefs.current[j] = el; }} aria-hidden="true" className="pointer-events-none fixed inset-0 [clip-path:polygon(0_0,100%_0,100%_0,0_0)]" style={{ background: c, zIndex: 55 + j }} />
        ))}
      {shown && (
        <div
          ref={panelRef}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-paper [clip-path:polygon(0_0,100%_0,100%_0,0_0)]"
        >
          {/* Space for the fixed wordmark and the Menu button, which stay on top of the menu */}
          <div className="h-[72px] shrink-0" />

          <div ref={contentRef} className="flex flex-1 flex-col will-change-transform">
          <div className="container-x grid flex-1 items-center gap-10 py-6 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Preview of the hovered link */}
            <div className="relative hidden aspect-[4/5] max-h-[58svh] w-full max-w-[420px] overflow-hidden rounded-2xl bg-well ring-1 ring-paper/15 lg:block" aria-hidden="true">
              <Preview href={preview} />
            </div>

            <nav aria-label="Main">
              <motion.ul initial="hide" animate={expanded ? "show" : "hide"} variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: reduce ? 0 : 0.6 } }, hide: {} }}>
                {primary.map((l, i) => (
                  <motion.li key={l.href} variants={{ hide: { opacity: 0, y: reduce ? 0 : 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}>
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={l.href}
                      onClick={go(l.href)}
                      onMouseEnter={() => setHovered(l.href)}
                      onFocus={() => setHovered(l.href)}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className="group inline-flex items-baseline gap-4 py-1 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight"
                    >
                      <span className="font-mono text-sm font-medium text-mist">{String(i + 1).padStart(2, "0")}</span>
                      <span className="relative">
                        {l.label}
                        <span className={`absolute -bottom-1 left-0 h-[0.08em] bg-signal transition-all duration-300 ${isActive(l.href) ? "w-full" : "w-0 group-hover:w-full group-focus-visible:w-full"}`} />
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: expanded ? 1 : 0, transition: { delay: expanded && !reduce ? 0.95 : 0, duration: 0.4 } }}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
              >
                {secondary.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={go(l.href)} aria-current={isActive(l.href) ? "page" : undefined} className={`inline-flex min-h-[44px] items-center text-base font-semibold transition-colors ${isActive(l.href) ? "text-signal" : "text-mist hover:text-paper"}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </motion.ul>
            </nav>
          </div>

          <div className="container-x flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-paper/10 py-5 text-sm text-mist">
            <span>{site.location}</span>
            {hasEmail ? <a href={`mailto:${site.email}`} className="hover:text-paper">{site.email}</a> : <span className="hidden sm:inline">Websites for local businesses</span>}
            <Link href="/start-project" onClick={go("/start-project")} className="pop-sm inline-flex min-h-[44px] items-center gap-2 rounded-full bg-signal px-5 font-bold text-ink">
              Get my free preview <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          </div>
        </div>
      )}

      <div ref={pageRef}>{children}</div>
    </>
  );
}

// What the preview frame shows for each main link
function Preview({ href }: { href: string }) {
  const body = (() => {
    switch (href) {
      case "/team":
        return (
          <div className="grid h-full grid-rows-2 gap-1">
            {founders.map((f) => f.photo && (
              <div key={f.name} className="relative overflow-hidden">
                <Image src={f.photo} alt="" fill sizes="420px" className="object-cover object-[50%_25%]" />
              </div>
            ))}
          </div>
        );
      case "/pricing":
        return (
          <div className="flex h-full flex-col justify-end bg-signal p-8 text-ink">
            <p className="font-mono text-xs uppercase tracking-widest">{packages[0].name}</p>
            <p className="mt-2 font-display text-6xl font-extrabold leading-none">from {packages[0].price}</p>
            <p className="mt-4 text-sm font-semibold">Free preview first. Pay if you like it.</p>
          </div>
        );
      case "/contact":
        return (
          <div className="flex h-full flex-col justify-end bg-sand p-8 text-ink">
            <p className="font-display text-6xl font-extrabold leading-none">Say hi.</p>
            <p className="mt-4 text-sm font-semibold">We reply within 1–2 business days.</p>
          </div>
        );
      case "/services":
        return <MockupPanel type="dashboard" className="h-full" />;
      default:
        return <MockupPanel type="site" className="h-full" />;
    }
  })();
  return (
    <motion.div key={href} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
      {body}
    </motion.div>
  );
}
