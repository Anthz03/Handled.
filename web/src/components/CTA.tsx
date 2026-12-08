import { ArrowUpRight } from "lucide-react";
import { Edge } from "./Liquid";
import { Pour } from "./Pour";
import { CutText, Reveal } from "./Motion";

// The closing call to action: a dark band under a liquid edge, with one big line and one button.
export function CTA({
  title = "See your new site before you pay.",
  body = "Send us your business name and Facebook or Google Maps page. We'll design a free preview of your homepage.",
  label = "Get my free preview",
}: { title?: string; body?: string; label?: string }) {
  return (
    <section className="relative bg-ink text-paper on-dark">
      <Edge at="top" />
      <div className="container-x pb-28 pt-[calc(var(--cut)+4rem)] md:pb-36">
        <h2 className="display-xl max-w-4xl"><CutText inView>{title}</CutText></h2>
        <Reveal>
          <div className="mt-10 flex flex-col gap-8 border-t border-paper/10 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-mist">{body}</p>
            <Pour href="/start-project" className="h-16 self-start text-lg [--px:2rem] md:self-auto">{label} <ArrowUpRight className="h-5 w-5" /></Pour>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
