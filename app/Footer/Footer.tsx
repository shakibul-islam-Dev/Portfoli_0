import Link from "next/link";
import { siteConfig } from "@/lib/site";
import ClientOnly from "../Components/ClientOnly";
import LocalTime from "../Components/LocalTime";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Skills", href: "/skills" },
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-foreground/10 bg-foreground/[0.02] py-10">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-heading text-lg font-semibold">Let&apos;s talk</p>
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="mt-2 inline-block text-sm underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground/60"
          >
            {siteConfig.author.email}
          </a>
          <p className="mt-2 max-w-xs text-sm leading-6 text-foreground/65">
            Open to conversations about React and full stack work. The quickest
            way to reach me is email.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50">
            Navigate
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-foreground/75">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50">
            Elsewhere
          </p>
          <ul className="space-y-2 text-sm text-foreground/75">
            <li>
              <a href={siteConfig.socials.github} target="_blank" rel="noreferrer noopener" className="hover:text-foreground">
                GitHub
              </a>
            </li>
            <li>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-foreground">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`tel:${siteConfig.author.phone}`} className="hover:text-foreground">
                {siteConfig.author.phone}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50">
            Location
          </p>
          <p className="text-sm text-foreground/75">Dhaka, Bangladesh</p>
          <p className="mt-1 text-xs text-foreground/55">
            <ClientOnly>
              <LocalTime />
            </ClientOnly>
          </p>
          <p className="mt-3 text-xs text-foreground/45">
            © 2026 {siteConfig.name}. Built with Next.js, Tailwind CSS, and React.
          </p>
        </div>
      </div>
    </footer>
  );
}
