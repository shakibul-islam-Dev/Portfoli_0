"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Skills", href: "/skills" },
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function NavigationBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[var(--md-sys-color-surface)]/85 backdrop-blur-xl">
        <nav aria-label="Primary" className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Shakibul Islam — home" className="group flex items-center gap-3">
            <Logo className="transition-transform group-hover:scale-105" />
            <span className="hidden text-sm font-semibold tracking-tight text-white sm:block">Shakibul Islam</span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block rounded-full px-4 py-2 transition-colors ${
                    isActive(link.href)
                      ? "bg-white text-[var(--md-sys-color-on-primary)] font-semibold"
                      : "text-white/65 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] transition-colors hover:bg-white/10 md:hidden"
          >
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[60] md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={`absolute top-0 right-0 flex h-full w-[82%] max-w-sm flex-col border-l border-white/10 bg-[var(--md-sys-color-surface-container)] p-6 shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo />
              <span className="font-semibold text-white">Menu</span>
            </div>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-xl text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              ×
            </button>
          </div>

          <nav className="mt-8 flex-1" aria-label="Mobile">
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-4 transition-colors ${
                      isActive(link.href)
                        ? "border-fuchsia-400/30 bg-gradient-to-r from-violet-500/15 to-cyan-400/10 text-white"
                        : "border-white/[0.06] bg-white/[0.02] text-white/70 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-base font-medium">
                      <span className="text-xs text-white/35">0{index + 1}</span>
                      {link.label}
                    </span>
                    <span className="text-white/35">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-white/10 pt-5 text-sm text-white/50">
            <p>Dhaka, Bangladesh</p>
            <a href="mailto:ishakibul98@gmail.com" className="mt-1 block text-white/70 hover:text-white">
              ishakibul98@gmail.com
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
