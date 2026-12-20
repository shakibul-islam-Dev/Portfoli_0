import { contactDetails } from "./data";

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-foreground/10 py-4 first:border-t-0 first:pt-0 last:pb-0">
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50">
        {label}
      </p>
      <div className="text-sm leading-6 text-foreground/85">{children}</div>
    </div>
  );
}

export default function ContactDetails() {
  return (
    <aside className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6 sm:p-7">
      <div className="space-y-1">
        <DetailRow label="Email">
          <a
            href={`mailto:${contactDetails.email}`}
            className="underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground/60"
          >
            {contactDetails.email}
          </a>
        </DetailRow>

        <DetailRow label="Phone">
          <a
            href={`tel:${contactDetails.phone}`}
            className="underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground/60"
          >
            {contactDetails.phoneDisplay}
          </a>
        </DetailRow>

        <DetailRow label="Based in">
          <p>{contactDetails.location}</p>
          <p className="text-foreground/55">Available for remote work</p>
        </DetailRow>

        <DetailRow label="Elsewhere">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <a
              href={contactDetails.github}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground/60"
            >
              GitHub
            </a>
            <a
              href={contactDetails.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground/60"
            >
              LinkedIn
            </a>
          </div>
        </DetailRow>
      </div>
    </aside>
  );
}
