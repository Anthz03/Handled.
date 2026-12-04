import { Button } from "@/components/Button";
import { WindowHero } from "@/components/WindowHero";
import { Index, SectionHeading } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { FounderCard } from "@/components/FounderCard";
import { PostCard } from "@/components/PostCard";
import { IndexList } from "@/components/IndexList";
import { Statement } from "@/components/Statement";
import { SceneRail } from "@/components/SceneRail";
import { MockupPanel } from "@/components/Mockup";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { Steps } from "@/components/Steps";
import { WorkGrid } from "@/components/WorkGrid";
import { PlanPicker } from "@/components/PlanPicker";
import { Faq } from "@/components/Faq";
import { founders, packages, posts, projectKindLabel, projects, services, type Project } from "@/lib/data";

// Sleek editorial homepage (owner-approved 2026-12-02): a dark product-style hero with a sample site in a window that tilts flat as you scroll, numbered sections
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


// The homepage shows owner-facing reads; the technical ones (databases, documentation) stay on /insights
const ownerPosts = posts.filter((p) => !["Databases", "Documentation"].includes(p.category));

// The offer in four numbers (after the stat bands on Shortscut and ad.boutique), all from the pricing terms
const facts: { pre?: string; n?: number; text?: string; unit: string; body: string }[] = [
  { pre: "₱", n: 0, unit: "", body: "for your homepage preview" },
  { n: 50, unit: "%", body: "down, only after you like the preview" },
  { text: "1–2", unit: " wks", body: "to launch a one-page site" },
  { n: 30, unit: " days", body: "of free fixes after launch" },
];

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
    { id: "faq", n: "07", label: "Questions" },
    { id: "insights", n: "08", label: "Insights" },
  ];

  return (
    <>
      <SceneRail scenes={scenes} />
      {/* Hero: the sample site builds itself under a spotlight, then gives way to the statement behind it */}
      <WindowHero>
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
      </WindowHero>

      {/* How it works */}
      <section id="how" className="bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading n="02" label="How it works" title="Three steps. You only pay at the second." />
            <Reveal><Button href="/process" variant="secondary">The full process</Button></Reveal>
          </div>
          <div className="mt-16"><Steps steps={steps} /></div>
        </div>
      </section>

      {/* The offer in numbers */}
      <section aria-label="The offer in numbers" className="border-y border-ink/15 bg-paper">
        <Stagger as="ul" className="container-x grid grid-cols-2 md:grid-cols-4">
          {facts.map((f, i) => (
            <StaggerItem as="li" key={f.body} className={`border-ink/15 py-10 md:py-14 ${i % 2 ? "border-l pl-6 md:pl-8" : ""} ${i === 2 ? "md:border-l md:pl-8" : ""} ${i > 1 ? "border-t md:border-t-0" : ""}`}>
              <p className="font-display text-5xl font-extrabold tracking-tight text-navy md:text-7xl">
                {f.pre}{f.n !== undefined ? <CountUp to={f.n} pad={false} /> : f.text}<span className="text-2xl md:text-3xl">{f.unit}</span>
              </p>
              <p className="mt-3 max-w-[14rem] text-sm leading-relaxed text-slate">{f.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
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
          <div className="mt-16"><WorkGrid items={projects.slice(0, 3)} /></div>
          <p className="sr-only">Status labels: {Object.values(projectKindLabel).join(", ")}.</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading n="05" label="Pricing" title="Prices you see before you ask." body="The preview is free. Then 50% down, 50% on launch, two rounds of revisions. A one-page site is usually live in one to two weeks." />
            <Reveal><Button href="/pricing" variant="secondary">What each includes</Button></Reveal>
          </div>
          <PlanPicker packages={packages} />
        </div>
      </section>

      {/* Team */}
      <section id="team" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading n="06" label="Team" title="The two people building your site." body="We're Benildeans who share a love for technology and a drive to build things that solve real-world problems." />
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
            <SectionHeading n="07" label="Questions" title="What owners ask us first." />
          </div>
          <Reveal><Faq items={faqs} /></Reveal>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="border-t border-ink/15 bg-paper py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading n="08" label="Insights" title="Quick reads for busy owners." />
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
