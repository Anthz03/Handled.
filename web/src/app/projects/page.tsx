import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/Section";
import { ProjectFilter } from "@/components/ProjectFilter";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Client work, prototypes, and course projects showing the websites and systems Handled builds.",
};

export default function Projects() {
  return (
    <>
      <PageHeader title="What we can build for you." body="Real client work, prototypes, and projects we've built across websites, systems, and databases." />
      <section className="container-x py-20">
        <p className="mb-12 flex items-start gap-3 rounded-2xl border border-ink/15 p-5 text-sm text-navy">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          Each project is labeled: client project, prototype, course project, or concept. Team projects credit what we built.
        </p>
        <h2 className="sr-only">All projects</h2>
        <ProjectFilter />
      </section>
      <CTA title="Have a similar project in mind?" label="Get my free preview" />
    </>
  );
}
