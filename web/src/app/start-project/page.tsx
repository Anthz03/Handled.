import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { MessengerButton } from "@/components/MessengerButton";
import Link from "next/link";
import { getService, packages, pricingTerms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Get a Free Preview",
  description: "Request a free preview of your new homepage from Handled. We reply within 1–2 business days.",
};

export default async function StartProject({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const service = getService((await searchParams).service ?? "");

  const include = [
    "Your business name",
    "Your Facebook page or Google Maps link, so we can use your photos, menu, and colors",
    "What you want customers to do: order, book, call, or visit",
    "Anything you like or dislike about your current site, if you have one",
  ];

  return (
    <>
      <PageHeader title="See your new website before you pay." body="Tell us about your business. We'll design your homepage for free and send it within 1–2 business days." />
      <section className="container-x relative grid items-start gap-6 py-20 lg:grid-cols-[1.3fr_1fr]">
        <ContactForm preview topic={service?.title ?? ""} />
        <div className="space-y-6 self-start">
        <div className="rounded-2xl bg-ink p-8 text-paper md:p-12 on-dark">
          <h2 className="font-display text-sm font-bold text-white/60">What helps us most</h2>
          <ul className="mt-5 space-y-3">
            {include.map((i) => (
              <li key={i} className="flex items-start gap-3 text-white/85"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> {i}</li>
            ))}
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-white/60">
            No commitment. If you don&apos;t like the preview, you owe us nothing.
          </p>
          <MessengerButton className="mt-6" />
        </div>
        {/* Prices here so visitors can pick a plan without leaving the form */}
        <div className="rounded-2xl border border-ink/15 p-8 md:p-10">
          <h2 className="font-display text-sm font-bold text-slate">Prices at a glance</h2>
          <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
            {packages.map((p) => (
              <li key={p.name} className="py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-extrabold text-navy">{p.name}</h3>
                  <p className="shrink-0 font-display font-extrabold text-navy">
                    <span className="text-xs font-normal text-slate">from </span>{p.price}{p.unit && <span className="text-xs font-normal text-slate">{p.unit}</span>}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate">{p.forWho}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2 text-sm text-slate">
            {pricingTerms.slice(0, 2).map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />{t}</li>)}
          </ul>
          <Link href="/pricing" className="mt-5 inline-block text-sm font-semibold text-navy underline underline-offset-4">What each plan includes</Link>
        </div>
        </div>
      </section>
    </>
  );
}
