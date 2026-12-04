"use client";
import { useState } from "react";
import type { Package } from "@/lib/data";

// Pricing with a "what do you need?" picker (after The Web Alchemist's estimate and MISC's "choose your project"):
// picking a need highlights the plan that fits it.
const needs = ["Be found online", "Take bookings or orders", "Keep my site updated"];

export function PlanPicker({ packages }: { packages: Package[] }) {
  const [pick, setPick] = useState(Math.max(0, packages.findIndex((p) => p.featured)));
  return (
    <div className="mt-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <p className="index text-steel">What do you need?</p>
        <div role="radiogroup" aria-label="What do you need?" className="flex flex-wrap gap-2">
          {needs.slice(0, packages.length).map((n, i) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={pick === i}
              onClick={() => setPick(i)}
              className={`min-h-[44px] rounded-full border px-5 text-sm font-semibold transition-colors duration-500 ease-[var(--ease-bounce)] ${pick === i ? "border-ink bg-ink text-paper" : "border-ink/20 text-navy hover:border-ink/50"}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 md:grid-cols-3">
        {packages.map((pk, i) => {
          const on = pick === i;
          return (
            <li key={pk.name} className={`flex h-full flex-col p-8 transition-colors duration-700 ease-[var(--ease-bounce)] md:p-10 ${on ? "bg-ink text-paper on-dark" : "bg-paper"}`}>
              <div className="flex items-center justify-between gap-4">
                <p className={`index ${on ? "text-mist" : "text-steel"}`}><span className="mr-3 opacity-60">[{String(i + 1).padStart(2, "0")}]</span>{pk.name}</p>
                <span className={`index rounded-full bg-signal px-3 py-1 text-ink transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}>Fits you</span>
              </div>
              <p className="mt-12 font-display text-5xl font-extrabold tracking-tight">
                {pk.price}<span className={`ml-1 text-base font-semibold ${on ? "text-mist" : "text-steel"}`}>{pk.unit}</span>
              </p>
              <p className={`mt-4 leading-relaxed ${on ? "text-mist" : "text-slate"}`}>{pk.forWho}</p>
              <ul className={`mt-8 border-t text-sm ${on ? "border-paper/15 text-paper" : "border-ink/15 text-navy"}`}>
                {pk.includes.slice(0, 3).map((it) => (
                  <li key={it} className={`border-b py-3 ${on ? "border-paper/15" : "border-ink/15"}`}>{it}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
