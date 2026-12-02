"use client";
import { useState } from "react";
import { drawBrowserBar, drawSampleSiteMobile, loadSiteFonts, SITE_W_MOBILE } from "@/lib/sampleSite";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";

const toWebp = (c: HTMLCanvasElement) => new Promise<Blob>((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error("encode failed"))), "image/webp", 0.88));

export function Exporter() {
  const [log, setLog] = useState<string[]>([]);
  async function run() {
    setLog(["Painting…"]);
    await loadSiteFonts();
    const files: [string, HTMLCanvasElement][] = [
      ["leaf-and-whisk-mobile", drawSampleSiteMobile(2)],
      ["leaf-and-whisk-mobile-bar", drawBrowserBar(2, SITE_W_MOBILE)],
    ];
    for (const [name, canvas] of files) {
      const res = await fetch(`/dev/sample-site/save?name=${name}`, { method: "POST", body: await toWebp(canvas) });
      setLog((l) => [...l, `${name}.webp ${canvas.width}×${canvas.height}: ${res.ok ? "saved" : `failed (${res.status})`}`]);
    }
  }
  return (
    <main className="container-x py-24">
      <h1 className="text-3xl font-extrabold">Export the sample site</h1>
      <p className="mt-2 text-steel">Writes the hero device&apos;s images to public/sample/.</p>
      <button type="button" onClick={run} className="pop-sm mt-6 rounded-full bg-signal px-5 py-2.5 font-bold text-ink">Export</button>
      <ul className="mt-6 space-y-1 font-mono text-sm">{log.map((l) => <li key={l}>{l}</li>)}</ul>
    </main>
  );
}
