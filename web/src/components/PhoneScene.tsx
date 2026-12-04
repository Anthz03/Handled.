"use client";
import { useSpring, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { BROWSER_BAR_H, SITE_W_MOBILE } from "@/lib/sampleSite";

// The hero's phone, in CSS 3D like the rest of the site's devices: aluminium rim, black bezel with the camera pill,
// stacked frame layers for thickness, side buttons, and a glass screen showing the phone-width sample café site.
// Driven by the hero's scroll timeline:
//   start: lying on its back under the headline, screen off · open: it rises and stands at a slight three-quarter
//   angle, screen on, the site scrolling · rest: lying down again, low in the view, where the hero parks it between its
//   section and the next.
// lid 0 screen off → 1 on · toOpen 0 start → 1 open · toRest 0 open → 1 rest · site 0 → 1 how far the site has
// scrolled · still: no scroll story (reduced motion), shown open.
// The site is a pre-made image (public/sample/, made at /dev/sample-site from lib/sampleSite.ts).
type Drive = { lid: MotionValue<number>; toOpen: MotionValue<number>; toRest: MotionValue<number>; site: MotionValue<number>; still?: boolean };

const SW = 390; // screen, CSS px at scale 1 (a 6.1-inch phone)
const SH = 844;
const BEZ = 14;
const RIM = 5;
const DW = SW + 2 * (BEZ + RIM);
const DH = SH + 2 * (BEZ + RIM);
const R = 66; // outer corner radius
const STATUS_H = 50;
const BAR_H = (BROWSER_BAR_H * SW) / SITE_W_MOBILE;
const LAYERS = 24; // thickness slices; only the rounded corners rely on them, the straight sides are solid walls
const DEPTH = 40; // thickness
const REST_Y = 0.8; // the lying phone's centre sits this far down the view; the hero's CLOSED_AT must match

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function PhoneScene({ lid, toOpen, toRest, site, still }: Drive) {
  const box = useRef<HTMLDivElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const pageImg = useRef<HTMLImageElement>(null);
  const off = useRef<HTMLDivElement>(null);
  const scrollMax = useRef(0);
  // Where the cursor is, -1 → 1 on each axis, eased: the open phone leans a few degrees toward it (mouse devices only)
  const px = useSpring(0, { stiffness: 60, damping: 18 });
  const py = useSpring(0, { stiffness: 60, damping: 18 });
  // Drag to turn the standing phone (degrees); let go and it springs back with a small wobble
  const dragY = useSpring(0, { stiffness: 110, damping: 11 });
  const dragX = useSpring(0, { stiffness: 110, damping: 11 });
  const glare = useRef<HTMLDivElement>(null);

  const measurePage = () => {
    const img = pageImg.current;
    if (img?.naturalWidth) scrollMax.current = Math.max(0, (img.naturalHeight * SW) / img.naturalWidth - (SH - STATUS_H - BAR_H));
    site.set(site.get()); // repaint the scroll position
  };

  useEffect(() => {
    let standing = false, raf = 0;
    const apply = () => {
      const el = box.current, d = device.current;
      if (!el || !d) return;
      const vw = el.clientWidth, vh = el.clientHeight;
      const wide = vw >= vh;
      el.style.perspective = `${2.2 * vh}px`;
      const awake = still ? 1 : clamp((lid.get() - 0.2) / 0.4);
      const u = still ? 1 : toOpen.get();
      const v = still ? 0 : toRest.get();
      const openS = Math.min((vh * (wide ? 0.82 : 0.72)) / DH, (vw * 0.86) / DW);
      const poses = {
        start: { rx: 62, ry: 0, rz: -18, s: (vh * (wide ? 0.42 : 0.4)) / DH, y: (wide ? 0.78 : 0.8) * vh },
        open: { rx: 4, ry: wide ? -16 : -8, rz: 0, s: still ? openS * 0.92 : openS, y: vh / 2 },
        rest: { rx: 66, ry: 0, rz: -8, s: (vh * (wide ? 0.4 : 0.36)) / DH, y: REST_Y * vh },
      };
      // Size and height follow u² so it turns first and grows mostly after
      const pose = (k: "rx" | "ry" | "rz" | "s" | "y") => lerp(lerp(poses.start[k], poses.open[k], k === "s" || k === "y" ? u * u : u), poses.rest[k], v);
      const s = pose("s");
      const lean = u * (1 - v); // only while it stands
      standing = lean > 0.001;
      // While it stands: a slow turn across the preview's scroll, a gentle idle sway, and the cursor lean
      // (a cosine across the scroll, so the turn has no corners), plus the drag
      const k = clamp(site.get()), t = still ? 0 : performance.now() / 1000;
      const turn = -Math.cos(k * Math.PI); // -1 → 1, eased at both ends
      const rx = pose("rx") + (-py.get() * 5 + Math.sin(k * Math.PI) * 3 + Math.sin(t * 0.9) * 1.2 + dragX.get()) * lean;
      const ry = pose("ry") + (px.get() * 9 + turn * 8 + Math.sin(t * 0.6) * 2.5 + dragY.get()) * lean;
      const rz = pose("rz") + (-turn * 1.5 + Math.sin(t * 0.45) * 0.6) * lean;
      d.style.transform = `translate3d(0, ${pose("y") - vh / 2}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale3d(${s}, ${s}, ${s})`;
      d.style.pointerEvents = lean > 0.6 && !still ? "auto" : "none";
      // The glass catches the light on the side the phone turns away from
      if (glare.current) glare.current.style.background = `radial-gradient(circle at ${50 - (ry - pose("ry")) * 2.5}% ${35 + (rx - pose("rx")) * 3}%, rgba(255,255,255,0.16), rgba(255,255,255,0) 48%)`;
      if (off.current) off.current.style.opacity = String(1 - awake);
      if (pageImg.current) pageImg.current.style.transform = `translateY(${-clamp(site.get()) * scrollMax.current}px)`;
    };
    apply();
    const offs = [lid, toOpen, toRest, site, px, py, dragX, dragY].map((m) => m.on("change", apply));
    const ro = new ResizeObserver(apply);
    if (box.current) ro.observe(box.current);
    const fine = !still && window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => { px.set((e.clientX / window.innerWidth) * 2 - 1); py.set((e.clientY / window.innerHeight) * 2 - 1); };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    // Drag: sideways turns it, up and down tips it; vertical touch scrolling still scrolls (touch-action: pan-y)
    const d = device.current;
    let from: { x: number; y: number; id: number } | null = null;
    const down = (e: PointerEvent) => { from = { x: e.clientX, y: e.clientY, id: e.pointerId }; d?.setPointerCapture(e.pointerId); d?.classList.add("cursor-grabbing"); };
    const drag = (e: PointerEvent) => {
      if (!from || e.pointerId !== from.id) return;
      dragY.set(Math.max(-55, Math.min(55, (e.clientX - from.x) * 0.35)));
      dragX.set(Math.max(-25, Math.min(25, -(e.clientY - from.y) * 0.15)));
    };
    const up = () => { from = null; dragY.set(0); dragX.set(0); d?.classList.remove("cursor-grabbing"); };
    if (!still && d) { d.addEventListener("pointerdown", down); d.addEventListener("pointermove", drag); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up); }
    // Idle sway: repaint every frame only while the phone stands open
    const tick = () => { if (standing) apply(); raf = requestAnimationFrame(tick); };
    if (!still) raf = requestAnimationFrame(tick);
    return () => { offs.forEach((o) => o()); ro.disconnect(); window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf);
      if (d) { d.removeEventListener("pointerdown", down); d.removeEventListener("pointermove", drag); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up); }
    };
  }, [lid, toOpen, toRest, site, still, px, py, dragX, dragY]);

  return (
    <div ref={box} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        ref={device}
        className="absolute left-1/2 top-1/2 cursor-grab touch-pan-y select-none [transform-style:preserve-3d] will-change-transform"
        style={{ width: DW, height: DH, marginLeft: -DW / 2, marginTop: -DH / 2 }}
      >
        {/* Soft shadow under it, on the "table", seen when it lies down */}
        <div className="absolute -inset-[10%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.45),rgba(0,0,0,0.15)_60%,transparent)]" style={{ transform: `translateZ(${-DEPTH - 6}px)` }} />
        {/* Thickness */}
        {Array.from({ length: LAYERS }).map((_, i) => (
          <div key={i} className="absolute inset-0 bg-linear-to-r from-alu-500 via-alu-200 to-alu-500" style={{ borderRadius: R, transform: `translateZ(${-((i + 1) * DEPTH) / LAYERS}px)` }} />
        ))}
        {/* Solid side walls along the straight edges, so the phone has no gaps when seen side-on */}
        <div className="absolute left-0 bg-linear-to-r from-alu-200 via-alu-100 to-alu-400" style={{ top: R, height: DH - 2 * R, width: DEPTH, transformOrigin: "left center", transform: "rotateY(90deg)" }} />
        <div className="absolute right-0 bg-linear-to-l from-alu-200 via-alu-100 to-alu-400" style={{ top: R, height: DH - 2 * R, width: DEPTH, transformOrigin: "right center", transform: "rotateY(-90deg)" }} />
        <div className="absolute top-0 bg-linear-to-b from-alu-200 via-alu-100 to-alu-400" style={{ left: R, width: DW - 2 * R, height: DEPTH, transformOrigin: "center top", transform: "rotateX(-90deg)" }} />
        <div className="absolute bottom-0 bg-linear-to-t from-alu-200 via-alu-100 to-alu-400" style={{ left: R, width: DW - 2 * R, height: DEPTH, transformOrigin: "center bottom", transform: "rotateX(90deg)" }} />
        {/* Back panel */}
        <div className="absolute inset-0 bg-linear-to-br from-alu-300 to-alu-600" style={{ borderRadius: R, transform: `translateZ(${-DEPTH}px)` }} />
        {/* Side buttons */}
        <span className="absolute -left-[4px] top-[20%] h-[7%] w-[6px] rounded-l bg-alu-400" style={{ transform: `translateZ(${-DEPTH / 2}px)` }} />
        <span className="absolute -left-[4px] top-[29%] h-[7%] w-[6px] rounded-l bg-alu-400" style={{ transform: `translateZ(${-DEPTH / 2}px)` }} />
        <span className="absolute -right-[4px] top-[25%] h-[11%] w-[6px] rounded-r bg-alu-400" style={{ transform: `translateZ(${-DEPTH / 2}px)` }} />
        {/* Front: rim, bezel, screen */}
        <div className="absolute inset-0 bg-linear-to-br from-alu-100 via-alu-300 to-alu-500" style={{ borderRadius: R, padding: RIM }}>
          <div className="h-full w-full bg-bezel" style={{ borderRadius: R - RIM, padding: BEZ }}>
            <div className="relative h-full w-full overflow-hidden bg-[#f5f0e6] text-[#1f2a1f]" style={{ borderRadius: R - RIM - BEZ }}>
              {/* Status bar with the camera pill */}
              <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-[#f5f0e6] px-8 text-[15px] font-semibold" style={{ height: STATUS_H }}>
                <span>9:41</span>
                <span className="absolute left-1/2 top-[11px] h-[30px] w-[110px] -translate-x-1/2 rounded-full bg-key" />
                <span className="flex items-center gap-1">
                  <span className="h-[9px] w-[3px] rounded-sm bg-current" /><span className="h-[11px] w-[3px] rounded-sm bg-current" /><span className="h-[13px] w-[3px] rounded-sm bg-current" />
                  <span className="ml-1.5 h-[12px] w-[24px] rounded-[4px] border border-current/60 p-[1.5px]"><span className="block h-full w-[75%] rounded-[2px] bg-current" /></span>
                </span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element -- a fixed-size screen image inside a CSS 3D transform */}
              <img ref={pageImg} src="/sample/leaf-and-whisk-mobile.webp" alt="" decoding="async" onLoad={measurePage} className="absolute inset-x-0 w-full will-change-transform" style={{ top: STATUS_H + BAR_H }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sample/leaf-and-whisk-mobile-bar.webp" alt="" decoding="async" className="absolute inset-x-0 z-10 w-full" style={{ top: STATUS_H, height: BAR_H }} />
              <span className="absolute bottom-[8px] left-1/2 z-10 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-[#1f2a1f]/70" />
              {/* Off until it wakes */}
              <div ref={off} className="absolute inset-0 z-20 bg-[#060708]" />
              <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(120deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0)_42%)]" />
              <div ref={glare} className="pointer-events-none absolute inset-0 z-20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
