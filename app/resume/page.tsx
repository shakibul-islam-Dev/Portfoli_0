import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../Components/PageHeader";
import { siteConfig } from "@/lib/site";
import { getSiteContent } from "@/lib/content/get-content";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume and experience summary for Shakibul Islam.",
};

export default async function ResumePage() {
  const { experience, skills } = await getSiteContent();

  return (
    <div className="pb-16 sm:pb-20">
      <PageHeader
        eyebrow="Resume"
        title="Experience, at a glance."
        description="A compact summary of roles and tools. Add a PDF at /public/resume.pdf to offer a downloadable version."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link
          href="/resume.pdf"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Download PDF
        </Link>
        <a
          href={`mailto:${siteConfig.author.email}`}
          className="rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/[0.04]"
        >
          Request a copy
        </a>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
        <div className="border-t border-foreground/15">
          {experience.map((item) => (
            <div key={`${item.company}-${item.role}`} className="border-b border-foreground/15 py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-heading text-xl font-semibold">{item.role}</h2>
                <span className="text-sm text-foreground/55">{item.period}</span>
              </div>
              <p className="mt-1 text-sm text-foreground/60">{item.company}</p>
              <p className="mt-3 text-sm leading-7 text-foreground/70">{item.description}</p>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6">
          <h2 className="font-heading text-lg font-semibold">Core skills</h2>
          <div className="mt-5 space-y-5">
            {skills.map((group) => (
              <div key={group.category}>
                <p className="text-xs uppercase tracking-wider text-foreground/50">{group.category}</p>
                <p className="mt-2 text-sm leading-6 text-foreground/75">{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
