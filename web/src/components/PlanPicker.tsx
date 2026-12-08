"use client";
import { useId, useState } from "react";
import type { Package } from "@/lib/data";
import { flow } from "./Liquid";

// Pricing with a "what do you need?" picker (after The Web Alchemist's estimate and MISC's "choose your project"):
// picking a need pours ink into the plan that fits it.
const needs = ["Be found online", "Take bookings or orders", "Keep my site updated"];

export function PlanPicker({ packages }: { packages: Package[] }) {
  const [pick, setPick] = useState(Math.max(0, packages.findIndex((p) => p.featured)));
  const group = useId();
  return (
    <div className="mt-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <p className="font-semibold text-navy">What do you need?</p>
        <div role="radiogroup" aria-label="What do you need?" className="flex flex-wrap gap-2">
          {needs.slice(0, packages.length).map((n, i) => (
            <label
              key={n}
              className={`relative inline-flex min-h-[44px] cursor-pointer items-center has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink rounded-2xl border px-5 text-sm font-semibold transition-colors duration-500 ease-[var(--ease-bounce)] ${pick === i ? "border-ink bg-ink text-paper" : "border-ink/20 text-navy hover:border-ink/50"}`}
            >
              <input type="radio" name={group} checked={pick === i} onChange={() => setPick(i)} className="sr-only" />
              {n}
            </label>
          ))}
        </div>
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {packages.map((pk, i) => {
          const on = pick === i;
          return (
            <li key={pk.name} className={`relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-ink/15 p-8 transition-colors duration-500 md:p-10 ${on ? "text-paper on-dark" : ""}`}>
              <span aria-hidden="true" style={{ clipPath: on ? flow(110, -8) : flow(-24, 8) }} className="absolute -inset-px -z-10 bg-ink transition-[clip-path] duration-900 ease-[var(--ease-swing)] motion-reduce:transition-none" />
              <div className="flex items-center justify-between gap-4">
                <p className="text-xl font-extrabold">{pk.name}</p>
                <span aria-hidden={!on} className={`rounded-2xl bg-sand px-3 py-1 text-sm font-semibold text-ink transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}>Fits you</span>
              </div>
              <p className="mt-12 font-display text-5xl font-extrabold tracking-tight">
                <span className={`mb-1 block text-base font-semibold tracking-normal ${on ? "text-mist" : "text-steel"}`}>from</span>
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
