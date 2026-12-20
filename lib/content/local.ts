import type { SiteContent } from "./types";

export const localContent: SiteContent = {
  home: {
    name: "Shakibul Islam",
    role: "Full Stack Developer",
    summary:
      "I build modern, responsive web applications with React, Next.js, Node.js and MongoDB. Focused on clean components, sensible architecture, and interfaces that feel fast.",
    primaryCta: { label: "View my works", href: "/works" },
    secondaryCta: { label: "Contact me", href: "/contact" },
    capabilities: [
      {
        title: "Frontend development",
        description:
          "Responsive, accessible React interfaces built from reusable components.",
      },
      {
        title: "Full stack products",
        description:
          "API-backed applications with clean data flow from database to UI.",
      },
      {
        title: "Performance & UI quality",
        description:
          "Fast screens, thoughtful states, and pixel-aware implementation.",
      },
    ],
  },
  about: {
    headline: "WHO I AM",
    paragraphs: [
      "I'm Shakibul, a full-stack developer from Dhaka, Bangladesh. I build responsive, component-driven web applications with a focus on maintainable code and a smooth user experience.",
      "I work across the stack: TypeScript and React on the frontend, Node.js/Express and REST APIs on the backend, and MongoDB for data. I care about the small details that make a product feel reliable.",
    ],
    stats: [
      { label: "Core focus", value: "React / Next.js" },
      { label: "Backend", value: "Node / Express" },
      { label: "Database", value: "MongoDB" },
      { label: "Location", value: "Dhaka, BD" },
    ],
    principles: [
      "Build the smallest useful thing first, then improve it with feedback.",
      "Keep components boring: clear inputs, clear outputs, clear ownership.",
      "Treat loading, empty, and error states as part of the feature.",
    ],
  },
  skills: [
    {
      category: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "SCSS",
      ],
    },
    {
      category: "Backend & data",
      items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "ASP.NET basics"],
    },
    {
      category: "Tools & workflow",
      items: ["Git", "GitHub", "Postman", "Figma hand-off", "Vercel", "ESLint"],
    },
  ],
  projects: [
    {
      slug: "guizye-israel-new",
      title: "Guizye-Israel-New",
      subtitle: "Quiz Web Application",
      description:
        "An interactive quiz application with structured questions, result states, and a responsive interface.",
      tags: ["React.js", "TypeScript", "Tailwind CSS"],
      year: "2025",
      href: "/works",
      highlights: ["Interactive quiz flow", "Reusable question components", "Responsive UI"],
    },
    {
      slug: "gharda-new",
      title: "Gharda-New",
      subtitle: "Admin Panel / Dashboard",
      description:
        "Admin interface with listings, forms, status updates, and consistent UI across modules.",
      tags: ["React.js", "REST APIs", "React Hook Form", "Zod"],
      year: "2025",
      href: "/works",
      highlights: ["Dynamic forms", "Status flows", "Module-based layout"],
    },
    {
      slug: "astro-iq-react",
      title: "Astro-IQ-React",
      subtitle: "Astrology Web Application",
      description:
        "API-backed astrology application with data-driven screens and clear loading states.",
      tags: ["React.js", "REST APIs", "Context API"],
      year: "2024",
      href: "/works",
      highlights: ["API integration", "Data rendering", "State management"],
    },
    {
      slug: "multi-school-erp",
      title: "Multi-School Management ERP",
      subtitle: "Multi-Tenant School ERP Platform",
      description:
        "Large-scale management platform covering multiple modules, roles, and operational workflows.",
      tags: ["React.js", "REST APIs", "Redux Toolkit"],
      year: "2024",
      href: "/works",
      highlights: ["Multi-tenant structure", "Role-based UI", "Performance tuning"],
    },
  ],
  experience: [
    {
      role: "Frontend / Full Stack Developer",
      company: "Aerosol IO Limited",
      period: "Current",
      location: "Bangladesh",
      description:
        "Working across interface and server-side delivery on business web applications, with a focus on carrying frontend quality through the whole stack.",
      highlights: [
        "ASP.NET full stack work",
        "Business application features",
        "Interface-to-server delivery",
      ],
    },
    {
      role: "Freelance Web Developer",
      company: "Self-employed",
      period: "2023 — Present",
      location: "Remote",
      description:
        "Built responsive React and MERN applications for clients, from UI implementation to API integration.",
      highlights: [
        "React / Next.js builds",
        "REST API integration",
        "Responsive design hand-off",
      ],
    },
  ],
  philosophy: {
    title: "How I work",
    items: [
      {
        title: "Clarity before code",
        description:
          "Agree on the shape of the feature first, then implement it in small reviewable steps.",
      },
      {
        title: "Reusable by default",
        description:
          "Components and hooks should be easy to reuse, rename, and replace without guesswork.",
      },
      {
        title: "Ship, measure, refine",
        description:
          "Release a working version, watch how it behaves, and improve the parts that matter.",
      },
    ],
  },
};
