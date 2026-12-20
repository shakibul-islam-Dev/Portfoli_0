"use client";

import { useEffect, useState } from "react";

type Props = {
  className?: string;
  showLabel?: boolean;
};

export default function LocalTime({ className = "", showLabel = true }: Props) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();

    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {time ? `${time} IST` : "--:--:-- IST"}
      {showLabel && <span className="ml-1 text-foreground/45">(your host&apos;s time)</span>}
    </span>
  );
}
