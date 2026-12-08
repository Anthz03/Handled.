import Link from "next/link";
import { hasEmail, nav, site } from "@/lib/site";
import { services } from "@/lib/data";
import { CutText } from "./Motion";
import { LiveClock } from "./LiveClock";

// Dark, quiet footer: mono index columns, a hairline meta row, and the wordmark set very large, sliced on the cut.
export function Footer() {
  const connect = [
    { href: site.socials.facebook, label: "Facebook" },
    { href: site.socials.linkedin, label: "LinkedIn" },
    { href: site.socials.instagram, label: "Instagram" },
  ].filter((l) => l.href && l.href !== "#");
  return (
    <footer className="relative overflow-hidden border-t border-paper/10 bg-ink text-mist on-dark">
      <div className="container-x grid gap-12 pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-extrabold text-paper">{site.shortName}<span className="text-sand">.</span></p>
          <p className="mt-5 max-w-xs leading-relaxed">{site.altTagline} Websites and systems for local businesses, from two students in Manila.</p>
          {hasEmail && <a href={`mailto:${site.email}`} className="mt-5 inline-block text-paper underline decoration-paper/30 underline-offset-[6px] hover:decoration-paper">{site.email}</a>}
        </div>
        <FooterCol title="Pages" links={[...nav, { href: "/process", label: "Process" }]} />
        <FooterCol title="Services" links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))} />
        <div>
          {connect.length > 0 && <FooterCol title="Connect" links={connect} />}
          <Link href="/start-project" className="mt-8 liquid-fill inline-flex min-h-[48px] items-center rounded-2xl px-6 text-sm font-semibold text-ink [--b1:var(--color-sand)] [--b2:var(--color-paper)]">
            Get my free preview
          </Link>
        </div>
      </div>
      <p aria-hidden="true" className="mt-24 select-none [--kerf:.016em] whitespace-nowrap pb-[2vw] text-center font-display text-[17vw] font-extrabold leading-[0.9] tracking-[-0.04em] text-paper">
        <CutText inView>{site.shortName.toLowerCase()}<span className="text-sand">.</span></CutText>
      </p>
      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name.replace(/\.$/, "")} · {site.location}</p>
          <div className="flex items-center gap-6">
            <LiveClock className="index text-mist" />
            <Link href="/privacy" className="hover:text-paper">Privacy</Link>
            <Link href="/terms" className="hover:text-paper">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="index font-normal text-mist">{title}</h3>
      <ul className="mt-6 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-paper/80 transition-colors hover:text-paper">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
