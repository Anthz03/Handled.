"use client";
import { useEffect, useState } from "react";
import { smoothScroll } from "@/lib/lenis";

// A thin progress rail on the right edge listing the page's sections by number (after the Awwwards reference Artem
// Gavrysh's scene rail). The section in view is drawn brighter and longer; names show on hover (so the rail never
// covers content). Wide screens only; inverts against the page.
export function SceneRail({ scenes }: { scenes: { id: string; n: string; label: string }[] }) {
  const [active, setActive] = useState(scenes[0]?.id);

  useEffect(() => {
    // The section crossing the middle of the screen is the current one
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    scenes.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [scenes]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY;
    if (smoothScroll.lenis) smoothScroll.lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <nav aria-label="Sections" className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 mix-blend-difference xl:block">
      <ol className="flex flex-col items-end gap-3">
        {scenes.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(s.id)}
                aria-current={on ? "true" : undefined}
                className="pointer-events-auto group relative flex min-h-[28px] items-center gap-3 text-paper"
              >
                <span className="index pointer-events-none absolute right-full mr-3 whitespace-nowrap opacity-0 transition-opacity duration-500 group-hover:opacity-80 group-focus-visible:opacity-80">{s.label}</span>
                <span className={`index tabular-nums transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}>{s.n}</span>
                <span className={`h-px bg-paper transition-[width] duration-700 ease-[var(--ease-bounce)] ${on ? "w-8" : "w-4 opacity-50"}`} />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
