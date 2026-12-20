import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
};

export default function PageHeader({ eyebrow, title, description }: Props) {
  return (
    <header className="mb-12 max-w-3xl space-y-5 py-14 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/55">
        {eyebrow}
      </p>
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {title}
      </h1>
      {description && (
        <div className="text-base leading-7 text-foreground/75 sm:text-lg">
          {description}
        </div>
      )}
    </header>
  );
}
