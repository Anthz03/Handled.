import { Edge } from "./Liquid";
import { CutText, Reveal } from "./Motion";

export function SectionHeading({ title, body, center, light }: { title: string; body?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`w-full max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className={`display-lg ${light ? "text-paper" : "text-navy"}`}><CutText inView>{title}</CutText></h2>
      {body && <Reveal><p className={`mt-6 max-w-2xl text-lg leading-relaxed ${light ? "text-mist" : "text-slate"}`}>{body}</p></Reveal>}
    </div>
  );
}

// Inner page top: charcoal, its lower edge a liquid surface on the menu's slope
export function PageHeader({ title, body }: { title: string; body?: string }) {
  return (
    <section className="relative overflow-x-clip bg-ink text-paper on-dark">
      <div className="container-x relative pb-[calc(var(--cut)+3rem)] pt-32 md:pt-40">
        <h1 className="display-xl max-w-5xl"><CutText>{title}</CutText></h1>
        {body && (
          <Reveal delay={0.35}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist">{body}</p>
          </Reveal>
        )}
      </div>
      <Edge at="bottom" />
    </section>
  );
}
