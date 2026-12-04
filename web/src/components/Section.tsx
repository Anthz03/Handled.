import { DecodeText, SplitWords, Reveal } from "./Motion";

// Mono index label, as in the menu: [01] SERVICES
export function Index({ n, label, className = "" }: { n?: string; label: string; className?: string }) {
  return (
    <p className={`index ${className}`}>
      {n && <span className="mr-3 opacity-60">[{n}]</span>}
      <DecodeText text={label} />
    </p>
  );
}

export function SectionHeading({ title, body, center, light, n, label }: { title: string; body?: string; center?: boolean; light?: boolean; n?: string; label?: string }) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {label && <Index n={n} label={label} className={`mb-6 ${light ? "text-mist" : "text-steel"}`} />}
      <h2 className={`display-lg ${light ? "text-paper" : "text-navy"}`}><SplitWords inView text={title} /></h2>
      {body && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${light ? "text-mist" : "text-slate"}`}>{body}</p>}
    </Reveal>
  );
}

export function PageHeader({ title, body, label }: { title: string; body?: string; label?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper on-dark">
      <div className="container-x relative pb-16 pt-32 md:pb-24 md:pt-40">
        <Index label={label ?? "Handled."} className="text-mist" />
        <h1 className="display-xl mt-8 max-w-5xl"><SplitWords text={title} /></h1>
        {body && (
          <Reveal delay={0.35}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist">{body}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
