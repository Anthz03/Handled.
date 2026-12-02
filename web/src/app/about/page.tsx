import type { Metadata } from "next";
import { PageHeader, SectionHeading } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { values } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";

export const metadata: Metadata = {
  title: "About Us",
  description: "Handled was started by two Benildean students who love technology and want to build solutions for real-world problems.",
};

export default function About() {
  return (
    <>
      <PageHeader label="About" title="Built by students who love solving real problems." body="A small team with a simple goal: make practical technology accessible to the people and businesses who need it." />

      <section className="container-x grid gap-12 py-28 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:self-start"><SectionHeading n="01" label="Story" title="It started on a whim." /></div>
        <Reveal className="space-y-6 text-xl leading-relaxed text-navy">
          <p>
            Handled began with two students from De La Salle-College of Saint Benilde and one spontaneous decision. We both loved technology, and we kept noticing the same thing around us: small businesses, organizations, and people with good ideas who were held back by manual processes, scattered records, or no online presence at all.
          </p>
          <p>
            So one day we stopped just talking about it and decided to start a company. No big plan, just a shared belief that technology should solve real problems, and that we could help.
          </p>
          <p>
            Today Handled is how we put that belief to work: designing websites, building systems, structuring databases, and giving honest technology advice to clients who need practical solutions.
          </p>
        </Reveal>
      </section>

      <section className="border-t border-ink/15 py-28">
        <div className="container-x">
          <SectionHeading n="02" label="Purpose" title="Why we do this." />
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 md:grid-cols-2">
            <StaggerItem className="h-full bg-paper p-10 md:p-12">
              <p className="index text-steel">Mission</p>
              <p className="mt-8 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy">To give individuals and businesses accessible, practical, and thoughtfully developed technology solutions.</p>
            </StaggerItem>
            <StaggerItem className="h-full bg-ink p-10 text-paper md:p-12 on-dark">
              <p className="index text-mist">Vision</p>
              <p className="mt-8 font-display text-3xl font-extrabold leading-tight tracking-tight">To become a trusted technology consulting partner recognized for delivering meaningful digital solutions and helping businesses adapt and grow through innovation.</p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="container-x py-28">
        <SectionHeading n="03" label="Values" title="What guides our work." />
        <Stagger className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <StaggerItem key={v.title} className="h-full">
              <div className="h-full border-t border-ink/15 pb-10 pt-6">
                <p className="index text-steel">[{String(i + 1).padStart(2, "0")}]</p>
                                <h3 className="mt-6 text-2xl font-extrabold text-navy">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{v.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-ink py-28 text-paper on-dark">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading light n="04" label="Approach" title="Understand first. Build second." />
          <Reveal delay={0.1}><p className="text-xl leading-relaxed text-mist">
            Every project begins with understanding your requirements: what you do, who you serve, and what is getting in the way. Only then do we recommend technology, and sometimes the honest answer is a simpler tool than you expected. When we build, we build exactly what was agreed, document it clearly, and stay with you until it works.
          </p></Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
