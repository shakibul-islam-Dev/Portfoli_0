import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "./Components/Reveal";
import VisitorCounter from "./Components/VisitorCounter";
import SideDotNav from "./Components/SideDotNav";
import ClientOnly from "./Components/ClientOnly";
import LocalTime from "./Components/LocalTime";

export const metadata: Metadata = {
  title: "S/I — Shakibul Islam | Full Stack Developer",
  description: "Portfolio of Shakibul Islam — full stack developer building responsive, component-driven web applications.",
};

const technologies = [
  "React.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit",
  "Node.js", "Express.js", "MongoDB", "Stripe", "Figma",
];

const whatIDo = [
  {
    no: "01",
    title: "Frontend Development",
    text: "The part of a product people see and touch — built to be quick, clear and consistent.",
    items: ["Responsive web interfaces", "Reusable component libraries", "Validated forms and dashboards"],
  },
  {
    no: "02",
    title: "MERN Stack Development",
    text: "A React interface connected to a Node.js and Express.js API, so the data path makes sense end to end.",
    items: ["REST APIs behind React apps", "Feature-complete small products"],
  },
  {
    no: "03",
    title: "Responsive UI Development",
    text: "Layouts designed for small screens first, then scaled up gracefully.",
    items: ["Mobile-friendly layouts", "Cross-browser verification", "Design-to-code implementation"],
  },
];

const philosophy = [
  { no: "01", title: "Reusable by default", text: "I build and centralize components and custom hooks, so consistency comes from the codebase itself." },
  { no: "02", title: "Fast by design", text: "Code splitting, memoization, lazy loading and lean state management are habits from the first commit." },
  { no: "03", title: "Proven, not assumed", text: "Components and hooks get tested. Interfaces get cross-browser checks. Code gets reviewed." },
  { no: "04", title: "Clear across the stack", text: "I trace data end to end, from REST endpoints to the pixel, and write things down clearly." },
];

const ecosystem = [
  { no: "01", title: "Core frontend", text: "Interactive applications with clean, typed code.", tools: "React.js / TypeScript / JavaScript" },
  { no: "02", title: "UI & styling", text: "Responsive layouts from phone to widescreen.", tools: "Tailwind CSS / SCSS / HTML5 / CSS3 / Figma" },
  { no: "03", title: "State & data", text: "Shared state, listings and dynamic views.", tools: "React Hooks / Context API / Redux Toolkit / REST APIs" },
  { no: "04", title: "Forms & validation", text: "Validated forms and status-driven UI.", tools: "React Hook Form / Zod" },
  { no: "05", title: "Testing & quality", text: "Tested, reviewed and consistent interfaces.", tools: "Testing Library / Cross-browser testing" },
  { no: "06", title: "Integrations", text: "Data-driven screens and payment flows.", tools: "REST APIs / Stripe / Postman" },
  { no: "07", title: "Backend", text: "APIs behind a React frontend.", tools: "Node.js / Express.js / MongoDB" },
  { no: "08", title: "Workflow & tools", text: "Predictable delivery with Git and managed hosting.", tools: "Git / GitHub / Vercel / Postman" },
];

const works = [
  { no: "01", title: "Guizye-Israel-New", type: "Quiz Web Application", text: "An interactive quiz application with timer-based questions, score tracking and a leaderboard." },
  { no: "02", title: "Astro-IQ-React", type: "Astrology Web Application", text: "An astrology platform with personalized horoscope predictions, backed by REST APIs." },
  { no: "03", title: "Gharda-New", type: "Admin Panel / Dashboard", text: "An admin panel with location and department management, dynamic forms and status updates." },
];

const buildSteps = [
  { no: "01", title: "Understand", text: "Start from the UI/UX requirements and the data that will feed them." },
  { no: "02", title: "Translate", text: "Turn designs into responsive, interactive React screens." },
  { no: "03", title: "Componentize", text: "Extract reusable components and hooks so the second screen costs less." },
  { no: "04", title: "Connect", text: "Integrate REST APIs and third-party services end to end." },
  { no: "05", title: "Verify & tune", text: "Test, review, then optimize where it actually pays off." },
];

const whyMe = [
  { no: "01", title: "I work well in teams", text: "Agile workflows, collaboration, code reviews and clear communication." },
  { no: "02", title: "Design arrives intact", text: "I translate designs into responsive React applications without losing intent." },
  { no: "03", title: "The integrations are handled", text: "REST APIs, third-party services and payment gateways such as Stripe." },
  { no: "04", title: "Frontend depth, full stack range", text: "React and TypeScript depth, with Node.js, Express.js and MongoDB across the stack." },
];

function SectionTitle({ no, label, title }: { no: string; label: string; title: string }) {
  return (
    <Reveal className="mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">{no} {label}</p>
      <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <SideDotNav />
      <div className="pb-20">
        <section id="intro" className="py-14 sm:py-20">
          <Reveal>
            <p className="text-sm text-foreground/55">Now: Full Stack Developer</p>
            <p className="mt-1 text-sm text-foreground/55">
              Dhaka, Bangladesh ·{" "}
              <ClientOnly>
                <LocalTime />
              </ClientOnly>
            </p>
            <h1 className="mt-8 max-w-4xl font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Shakibul Islam | Full Stack Developer
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/70 sm:text-lg">
              I build modern, responsive web applications with React and TypeScript — reusable components,
              careful state, and clean API integration — and I work across the full stack with Node.js,
              Express.js and MongoDB.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/works" className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:opacity-85">View my work</Link>
              <Link href="/contact" className="rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium hover:bg-foreground/[0.04]">Contact me</Link>
              <Link href="/resume" className="rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium hover:bg-foreground/[0.04]">Resume</Link>
            </div>
            <div className="mt-8">
              <ClientOnly>
                <VisitorCounter />
              </ClientOnly>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <li key={tech} className="rounded-full border border-foreground/15 px-3 py-1.5 text-xs text-foreground/70">{tech}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="about" className="border-t border-foreground/10 py-16 sm:py-20">
          <SectionTitle no="02" label="Who I am" title="A developer who cares about the details." />
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <p className="text-base leading-8 text-foreground/70">
                I&apos;m Shakibul, a full-stack developer from Dhaka, Bangladesh. I build responsive,
                component-driven web applications and work across the stack with React, Node.js, Express.js
                and MongoDB.
              </p>
            </Reveal>
            <Reveal delay={100} className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-foreground/10 p-5"><p className="text-sm text-foreground/55">Core focus</p><p className="mt-2 text-xl font-semibold">React / Next.js</p></div>
              <div className="rounded-xl border border-foreground/10 p-5"><p className="text-sm text-foreground/55">Key projects</p><p className="mt-2 text-xl font-semibold">4+</p></div>
              <div className="rounded-xl border border-foreground/10 p-5"><p className="text-sm text-foreground/55">Backend</p><p className="mt-2 text-xl font-semibold">Node / Express</p></div>
              <div className="rounded-xl border border-foreground/10 p-5"><p className="text-sm text-foreground/55">Location</p><p className="mt-2 text-xl font-semibold">Dhaka, BD</p></div>
            </Reveal>
          </div>
        </section>

        <section id="what-i-do" className="border-t border-foreground/10 py-16 sm:py-20">
          <SectionTitle no="03" label="What I do" title="Three ways I turn ideas into working software." />
          <div className="grid gap-6 md:grid-cols-3">
            {whatIDo.map((item, index) => (
              <Reveal key={item.no} delay={index * 90}>
                <article className="h-full rounded-2xl border border-foreground/10 p-6">
                  <p className="font-heading text-sm text-foreground/45">{item.no}</p>
                  <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-foreground/65">{item.text}</p>
                  <ul className="mt-5 space-y-2 text-sm text-foreground/70">
                    {item.items.map((sub) => <li key={sub} className="flex gap-2"><span className="mt-2 h-1 w-1 rounded-full bg-foreground/45" />{sub}</li>)}
                  </ul>
                  <Link href="/services" className="mt-6 inline-block text-sm font-medium underline underline-offset-4">Technical detail</Link>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="philosophy" className="border-t border-foreground/10 py-16 sm:py-20">
          <SectionTitle no="04" label="Development philosophy" title="How I think about building for the web." />
          <div className="grid gap-6 sm:grid-cols-2">
            {philosophy.map((item, index) => (
              <Reveal key={item.no} delay={index * 70}>
                <div className="border-t border-foreground/15 pt-6">
                  <p className="text-sm text-foreground/45">{item.no}</p>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-foreground/65">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="technology" className="border-t border-foreground/10 py-16 sm:py-20">
          <SectionTitle no="05" label="Technology ecosystem" title="The tools I reach for, and what they let me build." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map((item, index) => (
              <Reveal key={item.no} delay={(index % 4) * 60}>
                <article className="h-full rounded-xl border border-foreground/10 p-5">
                  <p className="text-xs text-foreground/45">{item.no}</p>
                  <h3 className="mt-2 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-foreground/65">{item.text}</p>
                  <p className="mt-4 text-xs text-foreground/50">{item.tools}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" className="border-t border-foreground/10 py-16 sm:py-20">
          <SectionTitle no="06" label="Selected work" title="Featured client applications & systems." />
          <div className="grid gap-6 md:grid-cols-3">
            {works.map((work, index) => (
              <Reveal key={work.no} delay={index * 90}>
                <article className="h-full rounded-2xl border border-foreground/10 p-6">
                  <p className="text-xs text-foreground/45">{work.no}</p>
                  <h3 className="mt-2 text-lg font-semibold">{work.title}</h3>
                  <p className="mt-1 text-sm text-foreground/55">{work.type}</p>
                  <p className="mt-4 text-sm leading-7 text-foreground/65">{work.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link href="/works" className="mt-8 inline-block text-sm font-medium underline underline-offset-4">Explore all works and enterprise platforms</Link>
          </Reveal>
        </section>

        <section id="process" className="border-t border-foreground/10 py-16 sm:py-20">
          <SectionTitle no="08" label="How I build products" title="A repeatable path from brief to shipped feature." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {buildSteps.map((step, index) => (
              <Reveal key={step.no} delay={index * 60}>
                <div className="border-t border-foreground/15 pt-5">
                  <p className="text-xs text-foreground/45">{step.no}</p>
                  <h3 className="mt-2 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-foreground/65">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="why-me" className="border-t border-foreground/10 py-16 sm:py-20">
          <SectionTitle no="10" label="Why work with me" title="What you can count on." />
          <div className="grid gap-6 sm:grid-cols-2">
            {whyMe.map((item, index) => (
              <Reveal key={item.no} delay={index * 70}>
                <div className="rounded-xl border border-foreground/10 p-6">
                  <p className="text-xs text-foreground/45">{item.no}</p>
                  <h3 className="mt-2 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-foreground/65">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact-cta" className="border-t border-foreground/10 py-16 sm:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">Let&apos;s talk</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Let&apos;s build something useful.</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-foreground/65">
              Have a project, a question or a role in mind? Send a message. I read everything.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:opacity-85">Start a conversation</Link>
              <Link href="/resume" className="rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium hover:bg-foreground/[0.04]">Download resume</Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
