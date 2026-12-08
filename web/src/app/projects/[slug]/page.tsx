import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { Reveal, CutText, Stagger, StaggerItem } from "@/components/Motion";
import { DemoBadge } from "@/components/DemoBadge";
import { MockupPanel } from "@/components/Mockup";
import { ServiceCard } from "@/components/ServiceCard";
import { Edge } from "@/components/Liquid";
import { CTA } from "@/components/CTA";
import { getProject, getService, projectKindLabel, projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title} (${projectKindLabel[p.kind]})`, description: p.summary } : {};
}

export default async function ProjectDetail({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const related = p.services.map(getService).filter((s) => s !== undefined);

  return (
    <>
      <section className="relative overflow-x-clip bg-ink text-paper on-dark">
        <div className="container-x relative pb-40 pt-32 md:pb-56 md:pt-40">
          <Link href="/projects" className="group inline-flex items-center gap-1.5 index text-mist hover:text-paper">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> All projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="index text-mist">{p.category}</span>
            <DemoBadge dark kind={p.kind} />
          </div>
          <h1 className="display-xl mt-5 max-w-4xl"><CutText>{p.title}</CutText></h1>
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{p.overview}</p>
            {p.credit && <p className="mt-4 max-w-2xl text-sm text-mist">{p.credit}</p>}
            {p.link && (
              <a href={p.link.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand hover:text-on-brand">
                {p.link.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </Reveal>
        </div>
        <Edge at="bottom" />
      </section>

      <section className="container-x relative -mt-32 pb-16 md:-mt-44">
        <Reveal y={60}>
          <div className="group">
            <MockupPanel type={p.mock} image={p.image} className={`mx-auto max-w-5xl rounded-2xl ${p.image ? "aspect-[16/10]" : "p-8 md:p-16"}`} />
          </div>
        </Reveal>
        {!p.image && <p className="mt-4 text-center text-sm text-slate">Illustration, not a screenshot</p>}
      </section>

      <section className="container-x pb-20">
        <h2 className="text-3xl font-extrabold text-navy">Project record</h2>
        <dl className="mt-6 grid border-t border-ink/15 sm:grid-cols-2">
          {[
            ["Type", projectKindLabel[p.kind]],
            ["Category", p.category],
            ["Built by", p.credit ?? "Handled. (a concept by the founders)"],
            ["Scope", p.features.join(", ")],
            ["Stack", p.tech.join(", ")],
            ["Services", related.map((s) => s.title).join(", ")],
          ].map(([k, v]) => (
            <div key={k} className="border-b border-ink/15 py-4 sm:pr-8">
              <dt className="index text-steel">{k}</dt>
              <dd className="mt-1 leading-relaxed text-navy">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {p.screens && (
        <section className="container-x pb-20">
          <h2 className="text-3xl font-extrabold text-navy">A look inside</h2>
          <p className="mt-2 text-sm text-slate">Screens from the system, filled with made-up sample data.</p>
          <ul className="mt-8 grid gap-8 md:grid-cols-2">
            {p.screens.map((s) => (
              <li key={s.src}>
                <figure>
                  <a href={s.src} target="_blank" rel="noreferrer">
                    <Image src={s.src} alt={`${s.label} screen`} width={1440} height={900} sizes="(min-width: 768px) 50vw, 100vw" className="w-full rounded-2xl border border-ink/15" />
                  </a>
                  <figcaption className="mt-3 font-semibold text-navy">{s.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container-x grid gap-12 pb-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-10">
          <div>
            <h2 className="text-3xl font-extrabold text-navy">The business problem</h2>
            <p className="mt-3 text-lg leading-relaxed text-navy">{p.problem}</p>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-navy">Our solution</h2>
            <p className="mt-3 text-lg leading-relaxed text-navy">{p.solution}</p>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-navy">Key functionalities</h2>
            <Stagger as="ul" gap={0.06} className="mt-5 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <StaggerItem as="li" key={f}>
                  <span className="flex items-start gap-3 border-t border-ink/15 py-4 font-medium text-navy">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" /> {f}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          {p.erd && (
            <div>
              <h2 className="text-3xl font-extrabold text-navy">Data structure (simplified ERD)</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {p.erd.map((e) => (
                  <div key={e.entity} className="overflow-hidden rounded-2xl border border-ink/15">
                    <div className="bg-ink px-4 py-2 font-mono text-sm font-semibold text-paper on-dark">{e.entity}</div>
                    <ul className="divide-y divide-ink/10 font-mono text-xs text-navy">
                      {e.fields.map((f) => <li key={f} className="px-4 py-2">{f}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-ink p-7 text-paper on-dark">
            <h2 className="index text-mist">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => <li key={t} className="rounded-2xl border border-paper/20 px-3 py-1 text-xs font-medium">{t}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-ink/15 p-7">
            <h2 className="index text-steel">What it delivers</h2>
            <ul className="mt-4 space-y-3">
              {p.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-slate"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {b}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate">Benefits of this type of solution, not measured results.</p>
          </div>
        </aside>
      </section>

      <section className="border-t border-ink/15 py-20">
        <div className="container-x">
          <Reveal><h2 className="display-lg text-navy">Related services</h2></Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => <ServiceCard key={s.slug} s={s} />)}
          </div>
        </div>
      </section>

      <CTA title="Build Something Similar." body="Have a project like this in mind? Tell us about it." label="Get my free preview" />
    </>
  );
}
