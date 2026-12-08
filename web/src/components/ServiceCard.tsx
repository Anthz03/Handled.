import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data";

// An index entry: hairline on top, the title large. Hover draws a rule and slides the title apart on the cut.
export function ServiceCard({ s }: { s: Service; i?: number }) {
  return (
    <Link href={`/services/${s.slug}`} className="group relative flex h-full flex-col border-t border-ink/15 pb-10 pt-6 text-ink">
      <span className="absolute left-0 top-[-1px] h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[var(--ease-bounce)] group-hover:scale-x-100" />
      <div className="flex justify-end text-steel">
        <ArrowUpRight className="h-5 w-5 transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:rotate-45 group-hover:text-ink" aria-hidden="true" />
      </div>
      <h3 className="mt-8 text-[1.75rem] font-extrabold leading-tight"><span className="cut-hover">{s.title}</span></h3>
      <p className="mt-3 flex-1 leading-relaxed text-steel">{s.summary}</p>
    </Link>
  );
}
