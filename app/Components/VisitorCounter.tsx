"use client";

import { useEffect, useState } from "react";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/visitors", { method: "POST" })
      .then((res) => res.json())
      .then((data: { count?: number }) => {
        if (active && typeof data.count === "number") setCount(data.count);
      })
      .catch(() => {
        // Keep the UI stable if the counter is unavailable.
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-3 py-1.5 text-xs text-foreground/60"
      aria-label="Website visitor count"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
      </span>
      {count === null ? "Counting visits..." : `${count.toLocaleString()} visits`}
    </span>
  );
}
