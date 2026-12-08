"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, MotionConfig, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MockupPanel } from "./Mockup";
import { BendFilter, GlassBar } from "./GlassBar";
import { LiveClock } from "./LiveClock";
import { Here, MenuLinks } from "./MenuLinks";
import { PageWipe } from "./PageWipe";
import { Pour } from "./Pour";
import { founders, packages } from "@/lib/data";
import { hasEmail, nav, site } from "@/lib/site";
import { smoothScroll } from "@/lib/lenis";

// The site's only navigation: an anchored "Menu" button and a full-screen menu of smoky frosted glass. Its front (the 8°
// slope, hanging like a pour, with light gathered along it) sweeps from the top of the screen to the bottom, frosting the
// page under it; the menu's content stays level and drifts down a little into place. On computers the page underneath is
// pushed: it turns clockwise, zooming just enough that it always fills the screen, so no gap ever shows. On touch screens
// it holds still (blurring a moving page costs too much there). Closing sweeps the front back up. The page is never
// re-scrolled: it is transformed in place, so sticky and scroll-driven sections stay where they were.
// Going to another page from here is PageWipe's job: the menu is simply gone once the pour has covered it.

const TURN = 8; // degrees: the slope of the sweeping front, and how far the page underneath turns
const SAG = 0.2; // how far the middle of the front hangs below its ends (fraction of the screen's height)
const DRIFT = 0.18; // the menu content starts this far up (fraction of the screen) and drifts into place
const EASE = [0.76, 0, 0.24, 1] as const;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

const PRIMARY = ["/services", "/projects", "/pricing", "/team", "/contact"];
const primary = PRIMARY.map((href) => nav.find((n) => n.href === href)!).filter(Boolean);
const secondary = [...nav.filter((n) => !PRIMARY.includes(n.href)), { label: "Process", href: "/process" }];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = !!useReducedMotion();
  const [phase, setPhase] = useState<"closed" | "opening" | "open" | "closing">("closed");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    // Chromium can bend what is behind the glass (see BendFilter); left off on touch screens, where it costs too much
    if ("userAgentData" in navigator && window.matchMedia("(hover: hover)").matches) document.documentElement.dataset.bend = "";
  }, []);
  const pageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<SVGSVGElement>(null);
  const still = useRef(false); // the page holds still behind the glass
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const vpTop = useRef(0); // the viewport's top, in page coordinates, when the menu opened
  const runId = useRef(0);
  const lastPath = useRef(pathname);
  const toMain = useRef(false); // a menu link changed the page: focus its content once the menu is gone
  const t = useMotionValue(0); // 0 site in place → 1 menu in place

  const apply = useCallback(() => {
    const page = pageRef.current, panel = panelRef.current; // panel: the menu, in front of the page
    const T = t.get(), H = window.innerHeight, W = document.documentElement.clientWidth;
    const slope = Math.tan((TURN * Math.PI) / 180) * W; // how much lower the edge is at the right than at the left
    if (page && !still.current) {
      // Pushed: turns clockwise about the screen's centre and zooms just enough to cover all four of the screen's
      // corners, so none of its edges ever comes into view (a turned page's top-right corner sits lower than its
      // top-left, so drifting it down would open a gap there). That zoom also means only what was on screen shows,
      // so the page needs no clip (a clip on a turning page made the GPU redraw it through a mask every frame).
      const turn = (T * TURN * Math.min(1, (1.3 * W) / H) * Math.PI) / 180;
      const c = Math.cos(turn), sn = Math.sin(turn);
      const zoom = Math.max(c + (H / W) * sn, c + (W / H) * sn);
      page.style.transformOrigin = `${W / 2}px ${vpTop.current + H / 2}px`;
      page.style.transform = `rotate(${turn}rad) scale(${zoom})`;
    }
    // The front: above the screen at 0, below it at 1
    const sag = SAG * H, left = T * (H + slope + sag) - slope;
    const front = Array.from({ length: 41 }, (_, i) => { const x = 1 - i / 40; return [x * W, left + slope * x - sag * (1 - Math.sin(Math.PI * x))]; });
    if (panel) {
      panel.style.clipPath = reduce || T === 1 ? "none" : `polygon(0 0, 100% 0, ${front.map(([x, y]) => `${x}px ${y}px`).join(", ")})`;
      panel.style.opacity = reduce ? String(T) : "";
    }
    if (rimRef.current) {
      rimRef.current.style.display = reduce || T === 0 || T === 1 ? "none" : "";
      const d = `M${front.map(([x, y]) => `${x} ${y}`).join("L")}`;
      rimRef.current.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
    }
    // The header row stays put; the rest drifts down into place
    if (contentRef.current) contentRef.current.style.transform = reduce ? "" : `translateY(${(T - 1) * DRIFT * H}px)`;
  }, [t, reduce]);

  useEffect(() => t.on("change", apply), [t, apply]);

  const open = useCallback(() => {
    if (phase === "closing") { toMain.current = false; return setPhase("opening"); } // turn back from wherever it is
    if (phase !== "closed" || !pageRef.current) return;
    // Land a smooth scroll that is still gliding (e.g. a flick back to the top) before the menu stops it, so the page
    // behind the menu, and the one you return to, is where you were heading, not frozen partway through a scene
    const l = smoothScroll.lenis;
    // (Lenis's own scrollTo ignores its current target, so stop it and jump there directly)
    if (l && Math.abs(l.targetScroll - window.scrollY) >= 1) {
      const to = l.targetScroll;
      l.stop();
      window.scrollTo(0, to);
    }
    vpTop.current = window.scrollY - (pageRef.current.getBoundingClientRect().top + window.scrollY);
    setHovered(null);
    setPhase("opening");
  }, [phase]);

  const close = useCallback(async () => {
    if (phase !== "open" && phase !== "opening") return;
    const id = ++runId.current;
    setPhase("closing");
    t.stop();
    await animate(t, 0, { duration: reduce ? 0.2 : Math.max(0.4, 0.85 * t.get()), ease: EASE });
    if (id === runId.current) setPhase("closed");
  }, [phase, t, reduce]);

  // Opening: the panel is mounted now; set the page up (no visible change yet), then swing
  useLayoutEffect(() => {
    if (phase !== "opening") return;
    const page = pageRef.current!;
    page.style.position = "relative";
    page.style.zIndex = "50"; // under the menu panel
    still.current = reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!still.current) page.style.willChange = "transform";
    apply();
    const id = ++runId.current;
    animate(t, 1, { duration: reduce ? 0.2 : Math.max(0.4, 1 - t.get()), ease: EASE }).then(() => {
      if (id !== runId.current) return;
      setPhase("open");
      // Inert only once the swing is done: setting it restyles every element on the page, a long frame if done as it starts
      page.inert = true;
      document.documentElement.style.overflow = "clip"; // keys can't scroll the page behind either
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
    document.documentElement.style.removeProperty("overflow");
    if (toMain.current) { toMain.current = false; document.getElementById("main")?.focus({ preventScroll: true }); }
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

  // The page changed under the open menu: PageWipe is covering the screen, so put the new page's top in view and drop the menu
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (phase === "closed") return document.getElementById("main")?.focus({ preventScroll: true });
    toMain.current = true;
    smoothScroll.lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    vpTop.current = 0;
    runId.current++;
    t.stop();
    t.set(0);
    setPhase("closed");
  }, [pathname, phase, t]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const go = (href: string) => () => { if (href === pathname) { toMain.current = true; close(); } };
  const shown = phase !== "closed";
  // The wordmark's glass: a drop that stretches into a plate over the first scroll, or as the menu comes in. Off it, the
  // bare wordmark inverts against the page; the two are cut where they meet
  const { scrollY } = useScroll();
  const off = useTransform(scrollY, (y) => (reduce ? +(y > 60) : clamp(y / 120)));
  const glide = useSpring(off, { stiffness: 260, damping: 40, restDelta: 0.001 });
  const plate = useTransform(() => clamp(Math.max((reduce ? off : glide).get(), t.get() * 2)));
  const plateClip = useTransform(plate, (m) => `inset(${22 * (1 - clamp(m * 3))}px ${(1 - m) * 100}% ${22 * (1 - clamp(m * 3))}px 0 round 22px)`);
  const bareClip = useTransform(plate, (m) => (m ? `inset(0 -2px 0 calc(${m} * (100% + 32px) - 17px))` : "none"));
  const clock = useTransform(plate, [0, 0.8], [1, 0]);
  const expanded = phase === "open" || phase === "opening";
  const preview = hovered ?? primary.find((l) => isActive(l.href))?.href ?? "/projects";

  return (
    <MotionConfig reducedMotion="user">
      <BendFilter />
      <header className="contents">
      {/* Wordmark, always on top: the glass plate with its own copy, then the bare one, which is the link */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[80]">
        <div className="container-x flex h-[72px] items-center">
          <motion.span style={{ clipPath: plateClip }} className="glass relative -ml-4 inline-flex min-h-[44px] items-center px-4 font-display text-xl font-extrabold text-paper">
            {site.shortName}.<span className="glass-edge absolute inset-0 rounded-full" />
          </motion.span>
        </div>
      </div>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[80] mix-blend-difference">
        <div className="container-x flex h-[72px] items-center">
          <Link href="/" onClick={phase === "closed" ? undefined : go("/")} className="pointer-events-auto inline-flex min-h-[44px] items-center font-display text-xl font-extrabold text-paper">
            <motion.span style={{ clipPath: bareClip }}>{site.shortName}.</motion.span>
          </Link>
          <motion.span style={{ opacity: clock }} className="ml-8 hidden lg:inline"><LiveClock className="index text-paper/70" /></motion.span>
        </div>
      </div>
      {/* The one action, in reach once the first screen (with its own button) is passed: it splits off the Menu button
          with the scroll, and merges back at the top, over the open menu (which has its own) and on the page it leads to */}
      <div className="fixed right-4 top-3.5 z-[80] md:right-6">
      <GlassBar merged={shown || pathname === "/start-project"}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (expanded ? close() : open())}
        aria-expanded={expanded}
        aria-controls="site-menu"
        className="inline-flex h-11 items-center gap-2 rounded-full px-3.5 text-sm font-bold sm:px-5 text-paper transition-colors hover:text-sand focus-visible:-outline-offset-4"
      >
        {expanded ? <X className="h-4 w-4 max-[380px]:hidden" aria-hidden="true" /> : <Menu className="h-4 w-4 max-[380px]:hidden" aria-hidden="true" />}
        {expanded ? "Close" : "Menu"}
      </button>
      </GlassBar>
      </div>
      </header>

      {/* Light along the sweeping front */}
      <svg ref={rimRef} aria-hidden="true" style={{ display: "none" }} className="pointer-events-none fixed inset-0 z-[61] h-full w-full" fill="none" stroke="var(--color-paper)">
        <path strokeWidth="18" strokeOpacity=".12" />
        <path strokeWidth="7" strokeOpacity=".22" />
        <path strokeWidth="2" strokeOpacity=".9" />
      </svg>
      {/* The menu stays mounted, hidden while closed, so opening it builds nothing (mounting it on the click made one long
          frame just as the sweep started) */}
      <div
        ref={panelRef}
        id="site-menu"
        style={{ visibility: shown ? undefined : "hidden" }}
        className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain frost text-paper [clip-path:polygon(0_0,100%_0,100%_0,0_0)]"
      >
        {/* Space for the fixed wordmark and the Menu button, which stay on top of the menu */}
        <div className="h-[72px] shrink-0" />

        <div ref={contentRef} className="flex flex-1 flex-col will-change-transform">
        <div className="container-x grid flex-1 items-center gap-10 py-6 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Preview of the hovered link */}
          <div className="relative hidden aspect-[4/5] max-h-[60svh] w-full max-w-[448px] rounded-[42px] bg-paper/10 p-3.5 lg:block" aria-hidden="true">
            <span className="slab-edge absolute inset-0 rounded-[inherit]" />
            <div className="relative h-full overflow-hidden rounded-2xl bg-well"><Preview href={preview} /></div>
          </div>

          <nav aria-label="Main">
            <MenuLinks links={primary} on={hovered ?? primary.find((l) => isActive(l.href))?.href ?? null} shown={expanded} isActive={isActive} onPick={setHovered} onGo={go} firstRef={firstLinkRef} />
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: expanded ? 1 : 0, transition: { delay: expanded && !reduce ? 0.7 : 0, duration: 0.4 } }}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
            >
              {secondary.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={go(l.href)} aria-current={isActive(l.href) ? "page" : undefined} className="inline-flex min-h-[44px] items-center text-base font-semibold text-paper decoration-paper/60 underline-offset-[6px] hover:underline">
                    {l.label}{isActive(l.href) && <Here className="ml-1 mt-2 h-1.5 w-1.5" />}
                  </Link>
                </li>
              ))}
            </motion.ul>
          </nav>
        </div>

        <div className="container-x flex shrink-0 flex-wrap items-center justify-between gap-4 py-5 text-sm text-paper">
          <span>{site.location}</span>
          {hasEmail ? <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a> : <span className="hidden sm:inline">Websites for local businesses</span>}
          <Pour href="/start-project" onClick={go("/start-project")} level={t} className="h-12 text-sm [--px:1.5rem]">Get my free preview <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Pour>
        </div>
        </div>
      </div>

      <div ref={pageRef}>{children}</div>
      <PageWipe />
    </MotionConfig>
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
          <div className="flex h-full flex-col justify-end bg-sand p-8 text-ink">
            <p className="font-mono text-xs uppercase tracking-widest">{packages[0].name}</p>
            <p className="mt-2 font-display text-6xl font-extrabold leading-none">from {packages[0].price}</p>
            <p className="mt-4 text-sm font-semibold">Free preview first. Pay if you like it.</p>
          </div>
        );
      case "/contact":
        return (
          <div className="flex h-full flex-col justify-end bg-mist p-8 text-ink">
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
