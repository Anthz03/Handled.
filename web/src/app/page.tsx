import { Button } from "@/components/Button";
import { WindowHero } from "@/components/WindowHero";
import { SectionHeading } from "@/components/Section";
import { Edge } from "@/components/Liquid";
import { CTA } from "@/components/CTA";
import { FounderCard } from "@/components/FounderCard";
import { PostCard } from "@/components/PostCard";
import { IndexList } from "@/components/IndexList";
import { Statement } from "@/components/Statement";
import { SceneRail } from "@/components/SceneRail";
import { MockupPanel } from "@/components/Mockup";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { DayRule } from "@/components/DayRule";
import { Steps } from "@/components/Steps";
import { WorkGrid } from "@/components/WorkGrid";
import { PlanPicker } from "@/components/PlanPicker";
import { Faq } from "@/components/Faq";
import { founders, packages, posts, projectKindLabel, projects, services, type Project } from "@/lib/data";

// Sleek editorial homepage (owner-approved 2026-12-02): a dark hero whose headline splits along the menu's diagonal to let a sample site through, section edges on
// the same cut, big index rows with cursor previews, after the diagonal menu and the Awwwards reference.

// A preview illustration for each service, in the same style as the project mockups
const serviceMock: Record<string, Project["mock"]> = {
  "website-development": "site",
  "system-development": "dashboard",
  "database-design": "erd",
  "ui-ux-design": "site",
  "it-consulting": "chart",
  "technical-documentation": "table",
};


// The homepage shows owner-facing reads; the technical ones (databases, documentation) stay on /insights
const ownerPosts = posts.filter((p) => !["Databases", "Documentation"].includes(p.category));

// Owners' questions, answered from the pricing terms and the website service
const faqs = [
  { q: "What do I get in the free preview?", a: "A designed homepage for your business, made from your business name and your Facebook or Google Maps page. It costs nothing and you don't have to commit." },
  { q: "What if I don't like it?", a: "You pay nothing. The homepage preview is free, and you only start paying if you want us to build the rest." },
  { q: "How do payments work?", a: "50% down to start the full build and 50% on launch. Two rounds of revisions are included, and we confirm a fixed price before any work you pay for." },
  { q: "How long does a website take?", a: "A simple one-page site usually takes one to two weeks. Larger multi-page sites take longer; we confirm a timeline before we start." },
  { q: "Do I need my own web address?", a: "It's optional. If you want one, it's registered in your name and billed at cost, about ₱800–₱1,500 a year." },
  { q: "What happens after launch?", a: "You get 30 days of free fixes. After that it's ₱500 per change, or included in the ₱1,000/month Care Plan." },
];
export default function Home() {
  const steps = [
    { pay: "₱0", when: "for the preview", title: "We design a free preview", body: "Send us your business name and your Facebook or Google Maps page. We mock up your homepage at no cost." },
    { pay: "50%", when: "down, only if you like it", title: "You decide", body: "Like it? We agree on a fixed price and build the rest. Don't like it? You owe us nothing." },
    { pay: "50%", when: "on launch", title: "We launch and look after it", body: "Your site goes live, and we're one Messenger message away for updates and fixes." },
  ];
  const industries = ["Cafés", "Restaurants", "Barbershops", "Salons", "Clinics", "Studios", "Local shops"];

  const scenes = [
    { id: "intro", label: "Intro" },
    { id: "how", label: "How it works" },
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "pricing", label: "Pricing" },
    { id: "team", label: "Team" },
    { id: "faq", label: "Questions" },
    { id: "insights", label: "Insights" },
  ];

  return (
    <>
      <SceneRail scenes={scenes} />
      {/* Hero: the sample site builds itself under a spotlight, then gives way to the statement behind it */}
      <WindowHero>
        <div className="container-x w-full pb-[calc(var(--cut)+4rem)] pt-10">
          <Statement
            text="You run the business. We handle the website, the bookings and the tech behind them, at a fixed price you see upfront."
            className="max-w-5xl font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-0.03em] [font-stretch:115%]"
          />
          <p className="mt-10 text-mist">
            Built for {industries.slice(0, -1).join(", ")} and {industries.at(-1)!.toLowerCase()}.{" "}
            <span className="text-paper">If you serve local customers, we can help.</span>
          </p>
        </div>
      </WindowHero>

      {/* How it works */}
      <section id="how" className="bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading title="Three steps. You only pay at the second." />
            <Reveal><Button href="/process" variant="secondary">The full process</Button></Reveal>
          </div>
          <div className="mt-16"><Steps steps={steps} /></div>
        </div>
      </section>

      {/* The timeline, to scale */}
      <section aria-label="How long it takes" className="bg-paper pb-28 md:pb-36">
        <div className="container-x">
          <SectionHeading title="The whole job, drawn to scale." body="One bar is one day, for a one-page site at the slow end." />
          <div className="mt-14"><DayRule /></div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading title="Websites first. The rest when you need it." />
            <Reveal><Button href="/services" variant="secondary">All services</Button></Reveal>
          </div>
          <div className="mt-16">
            <IndexList
              items={services.map((s) => ({
                href: `/services/${s.slug}`,
                title: s.title,
                meta: s.summary.split(".")[0].slice(0, 44) + "…",
                preview: <MockupPanel type={serviceMock[s.slug] ?? "site"} className="h-full" />,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="relative bg-ink pb-[calc(var(--cut)+4rem)] pt-[calc(var(--cut)*0.6+5rem)] text-paper on-dark">
        <Edge at="top" />
        <Edge at="bottom" />
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading light title="Things we've built, each one labeled." body="Client work, prototypes and course projects. We say which is which." />
            <Reveal><Button href="/projects" variant="outline-light">All projects</Button></Reveal>
          </div>
          <div className="mt-16"><WorkGrid items={projects.slice(0, 3)} /></div>
          <p className="sr-only">Status labels: {Object.values(projectKindLabel).join(", ")}.</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading title="Prices you see before you ask." body="The preview is free. Then 50% down, 50% on launch, two rounds of revisions. A one-page site is usually live in one to two weeks." />
            <Reveal><Button href="/pricing" variant="secondary">What each includes</Button></Reveal>
          </div>
          <PlanPicker packages={packages} />
        </div>
      </section>

      {/* Team */}
      <section id="team" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading title="The two people building your site." body="We're Benildeans who share a love for technology and a drive to build things that solve real-world problems." />
            <Reveal delay={0.15}><div className="mt-10"><Button href="/team" variant="secondary">Meet the team</Button></div></Reveal>
          </div>
          <Stagger className="grid gap-10 sm:grid-cols-2">
            {founders.map((f, i) => (
              <StaggerItem key={i} className={i === 1 ? "sm:mt-24" : ""}><FounderCard f={f} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Questions */}
      <section id="faq" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading title="What owners ask us first." />
          </div>
          <Reveal><Faq items={faqs} /></Reveal>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading title="Quick reads for busy owners." />
            <Reveal><Button href="/insights" variant="secondary">Read them all</Button></Reveal>
          </div>
          <Stagger className="mt-16 grid gap-10 md:grid-cols-3">
            {ownerPosts.slice(0, 3).map((p) => <StaggerItem key={p.slug}><PostCard p={p} /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      <CTA />
    </>
  );
}
