import type { Metadata } from "next";
import { PageHeader, SectionHeading } from "@/components/Section";
import { Button } from "@/components/Button";
import { CTA } from "@/components/CTA";
import { Stagger, StaggerItem } from "@/components/Motion";
import { addOns, packages, pricingTerms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Fixed starting prices for websites, booking, and ordering systems for local businesses in Metro Manila. Free homepage preview before you pay.",
};

export default function Pricing() {
  return (
    <>
      <PageHeader label="Pricing" title="Clear prices. Free preview first." body="No surprise quotes. Pick a starting point, see your free homepage preview, then decide." />
      <section className="container-x py-24">
        <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 lg:grid-cols-3">
          {packages.map((p, i) => (
            <StaggerItem key={p.name} className="h-full">
              <article className={`flex h-full flex-col p-8 md:p-10 ${p.featured ? "bg-ink text-paper on-dark" : "bg-paper"}`}>
                <p className={`index ${p.featured ? "text-mist" : "text-steel"}`}><span className="mr-3 opacity-60">[{String(i + 1).padStart(2, "0")}]</span>{p.name}</p>
                <p className="mt-10">
                  <span className={`text-sm ${p.featured ? "text-mist" : "text-slate"}`}>from </span>
                  <span className="font-display text-5xl font-extrabold tracking-tight">{p.price}</span>
                  {p.unit && <span className={`text-sm ${p.featured ? "text-mist" : "text-slate"}`}>{p.unit}</span>}
                </p>
                <p className={`mt-4 leading-relaxed ${p.featured ? "text-mist" : "text-slate"}`}>{p.forWho}</p>
                <ul className={`mt-8 flex-1 border-t ${p.featured ? "border-paper/10" : "border-ink/15"}`}>
                  {p.includes.map((item) => (
                    <li key={item} className={`border-b py-3 text-sm ${p.featured ? "border-paper/10" : "border-ink/10"}`}>{item}</li>
                  ))}
                </ul>
                <div className="mt-8"><Button href="/start-project" variant={p.featured ? "primary" : "secondary"}>Get my free preview</Button></div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <section className="border-t border-ink/15 py-24">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading n="02" label="Add-ons" title="Need more? We quote it after a quick call." />
            <ul className="mt-10 border-t border-ink/15">
              {addOns.map((a) => (
                <li key={a.name} className="border-b border-ink/15 py-5">
                  <h3 className="text-lg font-extrabold text-navy">{a.name}</h3>
                  <p className="mt-1 text-slate">{a.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading n="03" label="Terms" title="Fair and simple." />
            <ol className="mt-10 border-t border-ink/15">
              {pricingTerms.map((t, i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] border-b border-ink/15 py-5 text-lg text-navy">
                  <span className="index pt-1.5 text-steel">{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
