import Link from "next/link";
import type { Service } from "./types";

type Props = {
  service: Service;
};

export default function ServiceCard({ service }: Props) {
  return (
    <article
      id={service.id}
      className="group grid gap-6 border-t border-foreground/15 py-10 md:grid-cols-[88px_minmax(0,1fr)] md:gap-10"
    >
      <div className="flex items-start gap-4 md:block">
        <span className="font-heading text-4xl font-semibold tracking-tight text-foreground/25 md:text-5xl">
          {service.number}
        </span>
      </div>

      <div className="space-y-6">
        <header className="space-y-3">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {service.title}
          </h2>
          <p className="max-w-2xl text-base leading-7 text-foreground/75">
            {service.description}
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {service.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-foreground/15 bg-background/60 px-3 py-1 text-xs font-medium tracking-wide text-foreground/80"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/55">
              Typical use cases
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-foreground/80">
              {service.useCases.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/55">
              What you get
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-foreground/80">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/55">
              Related work
            </h3>
            {service.relatedWork && service.relatedWork.length > 0 ? (
              <ul className="space-y-2 text-sm leading-6">
                {service.relatedWork.map((work) => (
                  <li key={work.label}>
                    <Link
                      href={work.href}
                      className="text-foreground/80 underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/60"
                    >
                      {work.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm leading-6 text-foreground/70">
                {service.note ?? "Ask me about relevant examples."}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
