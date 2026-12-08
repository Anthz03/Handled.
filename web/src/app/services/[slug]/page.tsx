import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Minus } from "lucide-react";
import { Reveal, CutText, Stagger, StaggerItem } from "@/components/Motion";
import { Button } from "@/components/Button";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ProjectCard } from "@/components/ProjectCard";
import { Edge } from "@/components/Liquid";
import { CTA } from "@/components/CTA";
import { getService, projects, services } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: `${s.title} Services`, description: s.summary } : {};
}

function List({ title, items, icon = "check" }: { title: string; items: string[]; icon?: "check" | "minus" }) {
  const Icon = icon === "check" ? Check : Minus;
  return (
    <div className="h-full rounded-2xl border border-ink/15 p-8">
      <h2 className="index text-steel">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-3 leading-relaxed text-navy">
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${icon === "check" ? "text-brand" : "text-slate/60"}`} /> {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ServiceDetail({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = projects.filter((p) => p.services.includes(s.slug));

  return (
    <>
      <section className="relative overflow-x-clip bg-ink text-paper on-dark">
        <div className="container-x relative pb-[calc(var(--cut)+3rem)] pt-32 md:pt-40">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-paper/20 text-paper"><ServiceIcon icon={s.icon} /></span>
          </div>
          <h1 className="display-xl mt-6 max-w-4xl"><CutText>{s.title}</CutText></h1>
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{s.overview}</p>
            <div className="mt-10"><Button href={`/start-project?service=${s.slug}`}>Get my free preview</Button></div>
          </Reveal>
        </div>
        <Edge at="bottom" />
      </section>

      <section className="container-x py-20">
        <Reveal><h2 className="display-lg text-navy">What we offer</h2></Reveal>
        <Stagger as="ul" gap={0.05} className="mt-8 flex flex-wrap gap-3">
          {s.offers.map((o) => <StaggerItem as="li" key={o}><span className="block rounded-2xl border border-ink/20 px-5 py-2.5 text-sm font-medium text-navy">{o}</span></StaggerItem>)}
        </Stagger>
        <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
          <StaggerItem><List title="Problems we address" items={s.problems} icon="minus" /></StaggerItem>
          <StaggerItem><List title="How we solve them" items={s.solutions} /></StaggerItem>
          <StaggerItem><List title="Deliverables" items={s.deliverables} /></StaggerItem>
          <StaggerItem><List title="Benefits" items={s.benefits} /></StaggerItem>
        </Stagger>
      </section>

      {related.length > 0 && (
        <section className="border-t border-ink/15 py-20">
          <div className="container-x">
            <Reveal><h2 className="display-lg text-navy">Related projects</h2></Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ProjectCard key={p.slug} p={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-24">
        <Reveal><h2 className="display-lg text-navy">Frequently asked questions</h2></Reveal>
        <div className="mt-10 space-y-3">
          {s.faqs.map((f) => (
            <details key={f.q} className="group border-t border-ink/15 py-6 md:py-8">
              <summary className="cursor-pointer list-none text-lg font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl border border-ink/20 font-mono text-navy transition-transform duration-500 ease-[var(--ease-bounce)] group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CTA title={`Need ${s.title.toLowerCase()}?`} body="Tell us about your project and we'll get back to you within 1–2 business days." label="Get my free preview" />
    </>
  );
}
