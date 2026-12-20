import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../Components/PageHeader";
import { getSiteContent } from "@/lib/content/get-content";

export const metadata: Metadata = {
  title: "Works",
  description: "Selected projects built by Shakibul Islam.",
};

export default async function WorksPage() {
  const { projects } = await getSiteContent();

  return (
    <div className="pb-16 sm:pb-20">
      <PageHeader
        eyebrow="Selected work"
        title="Things I've built."
        description="A few projects that show the kind of work I do — interfaces, dashboards, and API-backed applications."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.slug} className="flex flex-col rounded-2xl border border-foreground/10 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-heading text-xl font-semibold">{project.title}</h2>
                <p className="mt-1 text-sm text-foreground/60">{project.subtitle}</p>
              </div>
              <span className="text-xs text-foreground/45">{project.year}</span>
            </div>
            <p className="mt-5 text-sm leading-7 text-foreground/70">{project.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-foreground/15 px-3 py-1 text-xs text-foreground/70">
                  {tag}
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-2 text-sm text-foreground/65">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/45" />
                  {highlight}
                </li>
              ))}
            </ul>
            {project.href && (
              <Link href={project.href} className="mt-6 text-sm font-medium underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground/60">
                View project context
              </Link>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
