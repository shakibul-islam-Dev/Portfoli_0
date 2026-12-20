import type { Metadata } from "next";
import PageHeader from "../Components/PageHeader";
import { getSiteContent } from "@/lib/content/get-content";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills and tools I use to build web applications.",
};

export default async function SkillsPage() {
  const { skills } = await getSiteContent();

  return (
    <div className="pb-16 sm:pb-20">
      <PageHeader
        eyebrow="Skills"
        title="Tools I use to get the work done."
        description="A practical stack for building interfaces, wiring APIs, and shipping maintainable products."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <section key={group.category} className="rounded-2xl border border-foreground/10 p-6 sm:p-7">
            <h2 className="font-heading text-xl font-semibold">{group.category}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-full border border-foreground/15 bg-background/60 px-3 py-1.5 text-sm text-foreground/80">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
