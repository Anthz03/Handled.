import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Founder } from "@/lib/data";
import { ParallaxFrame, WipeReveal } from "./Motion";

// A portrait (greyscale until hovered, drifting inside its frame as it scrolls), the role as a mono label, then the name and bio. `full` adds the details.
export function FounderCard({ f, full }: { f: Founder; full?: boolean; i?: number }) {
  return (
    <article className="group h-full">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-well">
        {f.photo ? (
          <WipeReveal className="absolute inset-0">
          <ParallaxFrame className="absolute inset-0">
            <Image
              src={f.photo}
              alt={`Portrait of ${f.name}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-[50%_25%] grayscale transition duration-700 ease-[var(--ease-bounce)] group-hover:grayscale-0"
            />
          </ParallaxFrame>
          </WipeReveal>
        ) : (
          <span role="img" aria-label="Portrait placeholder" className="absolute inset-0 grid place-items-center font-display text-8xl font-extrabold text-paper/20">{f.initials}</span>
        )}
      </div>
      <div className="pt-6">
        <p className="index text-steel">{f.role}</p>
        <h3 className="mt-3 text-2xl font-extrabold text-navy">{f.name}</h3>
        <p className="mt-3 leading-relaxed text-slate">{f.bio}</p>
        {full && (
          <dl className="mt-8 space-y-6 border-t border-ink/15 pt-6">
            <div>
              <dt className="index text-steel">Specialties</dt>
              <dd className="mt-3 text-navy">{f.specializations.join(" · ")}</dd>
            </div>
            <div>
              <dt className="index text-steel">Skills</dt>
              <dd className="mt-3 text-navy">{f.skills.join(" · ")}</dd>
            </div>
            <div>
              <dt className="index text-steel">Background</dt>
              <dd className="mt-3 text-slate">{f.background}</dd>
            </div>
          </dl>
        )}
        <a href={f.linkedin} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy underline decoration-current/30 underline-offset-[6px] hover:decoration-current">
          LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
