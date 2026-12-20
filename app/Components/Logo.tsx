type LogoSize = "sm" | "md" | "lg";

const sizeClasses: Record<LogoSize, string> = {
  sm: "h-8 w-8 text-[10px]",
  md: "h-10 w-10 text-[11px]",
  lg: "h-12 w-12 text-xs",
};

export default function Logo({
  size = "md",
  className = "",
}: {
  size?: LogoSize;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${sizeClasses[size]} ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -inset-1 rounded-full border border-white/30"
      />
      <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[var(--md-sys-color-primary-container)] via-[var(--md-sys-color-secondary-container)] to-[var(--md-sys-color-tertiary-container)] font-heading font-bold tracking-tight text-white shadow-lg shadow-black/25">
        S/I
      </span>
    </span>
  );
}
