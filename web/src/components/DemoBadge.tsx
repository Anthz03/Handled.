import { projectKindLabel, type ProjectKind } from "@/lib/data";

// Status label on every project: client work, prototype, course project, or concept. Client work gets the yellow dot.
export function DemoBadge({ dark, kind = "concept" }: { dark?: boolean; kind?: ProjectKind }) {
  return (
    <span className={`index inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${dark ? "border-paper/20 text-paper" : "border-ink/20 text-ink"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${kind === "client" ? "bg-signal" : "bg-current opacity-50"}`} /> {projectKindLabel[kind]}
    </span>
  );
}
