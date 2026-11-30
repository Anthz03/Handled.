import { projectKindLabel, type ProjectKind } from "@/lib/data";

// Status label on every project: client work, prototype, course project, or concept.
export function DemoBadge({ dark, kind = "concept" }: { dark?: boolean; kind?: ProjectKind }) {
  const solid = kind === "client";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${dark ? `border-2 ${solid ? "border-white" : "border-dashed border-white/50"} text-white` : `border-2 ${solid ? "border-ink" : "border-dashed border-ink/60"} text-ink -rotate-2`}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {projectKindLabel[kind]}
    </span>
  );
}
