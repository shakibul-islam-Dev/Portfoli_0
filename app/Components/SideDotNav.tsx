"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "intro", label: "Intro" },
  { id: "about", label: "Who I am" },
  { id: "what-i-do", label: "What I do" },
  { id: "philosophy", label: "Philosophy" },
  { id: "technology", label: "Technology" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "why-me", label: "Why me" },
  { id: "contact-cta", label: "Contact" },
];

export default function SideDotNav() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="pointer-events-none fixed top-1/2 right-3 z-50 hidden -translate-y-1/2 lg:block"
    >
      <ul className="pointer-events-auto flex flex-col gap-3 rounded-full border border-foreground/10 bg-background/70 p-2 backdrop-blur">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-label={section.label}
              title={section.label}
              className={`block h-2.5 w-2.5 rounded-full transition-all ${
                active === section.id
                  ? "scale-125 bg-foreground"
                  : "bg-foreground/30 hover:bg-foreground/60"
              }`}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
