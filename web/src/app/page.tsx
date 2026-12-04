import { Button } from "@/components/Button";
import { PhoneHero } from "@/components/PhoneHero";
import { Index, SectionHeading } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { FounderCard } from "@/components/FounderCard";
import { PostCard } from "@/components/PostCard";
import { IndexList } from "@/components/IndexList";
import { Statement } from "@/components/Statement";
import { SceneRail } from "@/components/SceneRail";
import { MockupPanel } from "@/components/Mockup";
import { DemoBadge } from "@/components/DemoBadge";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { founders, packages, posts, projectKindLabel, projects, services, type Project } from "@/lib/data";

// Sleek editorial homepage (owner-approved 2026-12-02): a dark product-style hero with the phone, numbered sections
// with hairlines, big index rows with cursor previews, after the diagonal menu and the Awwwards reference.

// A preview illustration for each service, in the same style as the project mockups
const serviceMock: Record<string, Project["mock"]> = {
  "website-development": "site",
  "system-development": "dashboard",
  "database-design": "erd",
  "ui-ux-design": "site",
  "it-consulting": "chart",
  "technical-documentation": "table",
};

export default function Home() {
  const steps = [
    { title: "We design a free preview", body: "Send us your business name and your Facebook or Google Maps page. We mock up your homepage at no cost." },
    { title: "You decide", body: "Like it? We agree on a fixed price and build the rest. Don't like it? You owe us nothing." },
    { title: "We launch and look after it", body: "Your site goes live, and we're one Messenger message away for updates and fixes." },
  ];
  const industries = ["Cafés", "Restaurants", "Barbershops", "Salons", "Clinics", "Studios", "Local shops"];

  const scenes = [
    { id: "intro", n: "00", label: "Intro" },
    { id: "how", n: "02", label: "How it works" },
    { id: "services", n: "03", label: "Services" },
    { id: "work", n: "04", label: "Work" },
    { id: "pricing", n: "05", label: "Pricing" },
    { id: "team", n: "06", label: "Team" },
    { id: "insights", n: "07", label: "Insights" },
  ];

  return (
    <>
      <SceneRail scenes={scenes} />
      {/* Hero: the phone wakes up on a free preview, then lies down onto the statement behind it */}
      <PhoneHero>
        <div className="container-x w-full py-10">
          <Index n="01" label="What we do" className="text-mist" />
          <Statement
            text="You run the business. We handle the website, the bookings and the tech behind them, at a fixed price you see upfront."
            className="mt-8 max-w-5xl font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-0.03em] [font-stretch:115%]"
          />
          <p className="mt-10 text-mist">
            Built for {industries.slice(0, -1).join(", ")} and {industries.at(-1)!.toLowerCase()}.{" "}
            <span className="text-paper">If you serve local customers, we can help.</span>
          </p>
        </div>
      </PhoneHero>

      {/* How it works */}
      <section id="how" className="bg-paper py-28 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading n="02" label="How it works" title="Three steps. You only pay at the second." />
            <Reveal delay={0.1}><div className="mt-10"><Button href="/process" variant="secondary">The full process</Button></div></Reveal>
          </div>
          <ol className="border-b border-ink/15">
            {steps.map((st, i) => (
              <li key={st.title} className="grid gap-4 border-t border-ink/15 py-10 md:grid-cols-[5rem_1fr]">
                <span className="font-display text-5xl font-extrabold text-ink/15">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl font-extrabold text-navy md:text-3xl">{st.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-slate">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading n="03" label="Services" title="Websites first. The rest when you need it." />
            <Reveal><Button href="/services" variant="secondary">All services</Button></Reveal>
          </div>
          <div className="mt-16">
            <IndexList
              items={services.map((s) => ({
                href: `/services/${s.slug}`,
                n: s.number,
                title: s.title,
                meta: s.summary.split(".")[0].slice(0, 44) + "…",
                preview: <MockupPanel type={serviceMock[s.slug] ?? "site"} className="h-full" />,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-ink py-28 text-paper on-dark md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading light n="04" label="Work" title="Things we've built, each one labeled." body="Client work, prototypes and course projects. We say which is which." />
            <Reveal><Button href="/projects" variant="outline-light">All projects</Button></Reveal>
          </div>
          <div className="mt-16">
            <IndexList
              light
              items={projects.map((p, i) => ({
                href: `/projects/${p.slug}`,
                n: String(i + 1).padStart(2, "0"),
                title: p.title,
                meta: <DemoBadge dark kind={p.kind} />,
                preview: <MockupPanel type={p.mock} className="h-full" />,
              }))}
            />
          </div>
          <p className="sr-only">Status labels: {Object.values(projectKindLabel).join(", ")}.</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading n="05" label="Pricing" title="Prices you see before you ask." body="The preview is free. Then 50% down, 50% on launch, two rounds of revisions." />
            <Reveal><Button href="/pricing" variant="secondary">What each includes</Button></Reveal>
          </div>
          <Stagger as="ul" className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 md:grid-cols-3">
            {packages.map((pk, i) => (
              <StaggerItem as="li" key={pk.name} className="h-full">
                <div className={`flex h-full flex-col p-8 md:p-10 ${pk.featured ? "bg-ink text-paper on-dark" : "bg-paper"}`}>
                  <p className={`index ${pk.featured ? "text-mist" : "text-steel"}`}><span className="mr-3 opacity-60">[{String(i + 1).padStart(2, "0")}]</span>{pk.name}</p>
                  <p className="mt-12 font-display text-5xl font-extrabold tracking-tight">
                    {pk.price}<span className={`ml-1 text-base font-semibold ${pk.featured ? "text-mist" : "text-steel"}`}>{pk.unit}</span>
                  </p>
                  <p className={`mt-4 leading-relaxed ${pk.featured ? "text-mist" : "text-slate"}`}>{pk.forWho}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading n="06" label="Team" title="Two students. One spontaneous idea." body="We're Benildeans who share a love for technology and a drive to build things that solve real-world problems." />
            <Reveal delay={0.15}><div className="mt-10"><Button href="/team" variant="secondary">Meet the team</Button></div></Reveal>
          </div>
          <Stagger className="grid gap-10 sm:grid-cols-2">
            {founders.map((f, i) => (
              <StaggerItem key={i} className={i === 1 ? "sm:mt-24" : ""}><FounderCard f={f} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading n="07" label="Insights" title="Quick reads for busy owners." />
            <Reveal><Button href="/insights" variant="secondary">Read them all</Button></Reveal>
          </div>
          <Stagger className="mt-16 grid gap-10 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => <StaggerItem key={p.slug}><PostCard p={p} /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      <CTA />
    </>
  );
}
