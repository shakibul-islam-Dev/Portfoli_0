import type { Metadata } from "next";
import PageHeader from "../Components/PageHeader";
import { getSiteContent } from "@/lib/content/get-content";

export const metadata: Metadata = {
  title: "About",
  description: "About Shakibul Islam — full stack developer from Dhaka, Bangladesh.",
};

export default async function AboutPage() {
  const { about, philosophy } = await getSiteContent();

  return (
    <div className="pb-16 sm:pb-20">
      <PageHeader eyebrow="About" title={about.headline} />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
        <div className="space-y-6">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-foreground/75">
              {paragraph}
            </p>
          ))}

          <section className="pt-8">
            <h2 className="font-heading text-2xl font-semibold">{philosophy.title}</h2>
            <div className="mt-6 space-y-5">
              {philosophy.items.map((item) => (
                <div key={item.title} className="border-t border-foreground/10 pt-5">
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-sm leading-7 text-foreground/65">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6 sm:p-7">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50">
            At a glance
          </p>
          <dl className="space-y-5">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs uppercase tracking-wider text-foreground/50">{stat.label}</dt>
                <dd className="mt-1 font-heading text-lg font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 border-t border-foreground/10 pt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50">
              Principles
            </p>
            <ul className="space-y-2 text-sm leading-6 text-foreground/70">
              {about.principles.map((principle) => (
                <li key={principle} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/45" />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
