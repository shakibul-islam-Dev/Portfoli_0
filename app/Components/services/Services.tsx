import Link from "next/link";
import PageHeader from "../PageHeader";
import { services } from "./data";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section id="services" className="pb-16 sm:pb-20">
      <div>
        <PageHeader
          eyebrow="Services"
          title="What I can build with you."
          description="Eight areas I work in, each based on things I have actually built. Each one lists the tools, the typical use cases, what you receive, and the related work."
        />
      </div>

      <div className="border-b border-foreground/15">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div className="max-w-xl space-y-2">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Have something in mind? Let&apos;s talk about it.
          </h2>
          <p className="text-sm leading-6 text-foreground/70">
            Tell me what you&apos;re building and I&apos;ll help you figure out the right shape for it.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85">
            Discuss a project
          </Link>
          <Link href="/works" className="inline-flex items-center rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.04]">
            See the work
          </Link>
        </div>
      </div>
    </section>
  );
}
