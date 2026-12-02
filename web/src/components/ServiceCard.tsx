import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data";

// An index entry: hairline on top, the service number in mono, the title large. Hover draws a yellow rule.
export function ServiceCard({ s }: { s: Service; i?: number }) {
  return (
    <Link href={`/services/${s.slug}`} className="group relative flex h-full flex-col border-t border-ink/15 pb-10 pt-6 text-ink">
      <span className="absolute left-0 top-[-1px] h-px w-0 bg-signal transition-[width] duration-700 ease-[var(--ease-bounce)] group-hover:w-full" />
      <div className="flex items-center justify-between text-steel">
        <span className="index">[{s.number}]</span>
        <ArrowUpRight className="h-5 w-5 transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:rotate-45 group-hover:text-ink" aria-hidden="true" />
      </div>
      <h3 className="mt-8 text-[1.75rem] font-extrabold leading-tight">{s.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-steel">{s.summary}</p>
    </Link>
  );
}
