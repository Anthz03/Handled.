"use client";
import { useEffect, useRef } from "react";
import { drawSampleSite, loadSiteFonts } from "@/lib/sampleSite";
// The sample café site uses a serif; only this lazily loaded chunk pulls it in
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";

// The sample café site, full width: painted on a canvas as a desktop page on wide screens (nothing to download), the
// exported phone layout as an image on narrow ones. onReady fires once its height is final.
export default function SampleSiteCanvas({ onReady }: { onReady?: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    let live = true;
    loadSiteFonts().then(() => {
      if (!live || !box.current) return;
      const c = drawSampleSite(4096);
      c.className = "block h-auto w-full";
      box.current.replaceChildren(c);
      onReady?.();
    });
    return () => { live = false; };
  }, [onReady]);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- a tall exported page; next/image would only resize it */}
      <img src="/sample/leaf-and-whisk-mobile.webp" alt="" width={1200} height={7011} onLoad={onReady} className="block h-auto w-full md:hidden" />
      <div ref={box} className="hidden bg-[#f5f0e6] md:block md:min-h-[100svh]" />
    </>
  );
}
