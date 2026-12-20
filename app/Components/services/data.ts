import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "frontend-development",
    number: "01",
    title: "Frontend Development",
    description:
      "The interface people actually use: fast, responsive, and built from clean, reusable parts.",
    tools: ["React.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"],
    useCases: [
      "Product interfaces",
      "Multi-page web apps",
      "Design-system style component sets",
    ],
    deliverables: [
      "Responsive, cross-browser-tested UI",
      "Reusable components and custom hooks",
      "Technical documentation",
    ],
    relatedWork: [
      { label: "Guizye-Israel-New — Quiz Web Application", href: "/works" },
      { label: "Gharda-New — Admin Panel / Dashboard", href: "/works" },
    ],
  },
  {
    id: "react-web-applications",
    number: "02",
    title: "React Web Applications",
    description:
      "Complete React applications with state, routing-level structure, and API-backed data.",
    tools: ["React.js", "React Hooks", "Context API", "Redux Toolkit"],
    useCases: [
      "Interactive apps such as quizzes",
      "Data-driven tools",
      "Customer-facing web apps",
    ],
    deliverables: [
      "Scalable component architecture",
      "Predictable state management",
      "Unit-tested components and hooks",
    ],
    relatedWork: [
      { label: "Guizye-Israel-New — Quiz Web Application", href: "/works" },
      { label: "Astro-IQ-React — Astrology Web Application", href: "/works" },
      {
        label: "Multi-School Management ERP — Multi-Tenant School ERP Platform",
        href: "/works",
      },
    ],
  },
  {
    id: "mern-stack-development",
    number: "03",
    title: "MERN Stack Development",
    description:
      "React frontends paired with Node.js and Express.js REST APIs, built with working knowledge of MongoDB.",
    tools: ["React.js", "Node.js", "Express.js", "MongoDB"],
    useCases: ["Small full-stack products", "API-backed content platforms"],
    deliverables: [
      "REST endpoints for the frontend's needs",
      "A connected React interface",
      "End-to-end data flow that makes sense",
    ],
    relatedWork: [
      { label: "Astro-IQ-React — Astrology Web Application", href: "/works" },
    ],
  },
  {
    id: "aspnet-full-stack-development",
    number: "04",
    title: "ASP.NET Full Stack Development",
    description:
      "Full stack work on the ASP.NET platform, the ground I work on in my current role.",
    tools: ["ASP.NET"],
    useCases: [
      "Business web applications",
      "Interface plus server-side delivery",
    ],
    deliverables: [
      "Full stack features from interface to server",
      "Frontend quality carried through the whole stack",
    ],
    note: "This is my current day-to-day role at Aerosol IO Limited. Project write-ups will follow the work; ask me about it.",
  },
  {
    id: "responsive-ui-development",
    number: "05",
    title: "Responsive UI Development",
    description:
      "Layouts designed to work on small screens first and scale up gracefully.",
    tools: ["HTML5", "CSS3", "SCSS", "Tailwind CSS", "Bootstrap"],
    useCases: [
      "Mobile-friendly websites and apps",
      "Reworking rigid desktop-only layouts",
    ],
    deliverables: [
      "Mobile-to-desktop layouts",
      "Cross-browser and cross-device verification",
    ],
    relatedWork: [
      { label: "Guizye-Israel-New — Quiz Web Application", href: "/works" },
      {
        label: "Multi-School Management ERP — Multi-Tenant School ERP Platform",
        href: "/works",
      },
    ],
  },
  {
    id: "api-integration",
    number: "06",
    title: "API Integration",
    description:
      "Wiring interfaces to REST APIs and third-party services, including payment gateways such as Stripe.",
    tools: ["REST APIs", "Stripe", "Postman"],
    useCases: [
      "Dynamic data rendering",
      "Secure payment flows",
      "Backend and frontend hand-offs",
    ],
    deliverables: [
      "Working, tested API connections",
      "Clear handling of loading and data states",
    ],
    relatedWork: [
      { label: "Gharda-New — Admin Panel / Dashboard", href: "/works" },
      {
        label: "Multi-School Management ERP — Multi-Tenant School ERP Platform",
        href: "/works",
      },
    ],
  },
  {
    id: "dashboard-admin-panel-development",
    number: "07",
    title: "Dashboard & Admin Panel Development",
    description:
      "Admin interfaces with consistent forms, listings, and status flows.",
    tools: ["React.js", "REST APIs", "React Hook Form", "Zod"],
    useCases: [
      "Back-office tools",
      "Management modules such as locations and departments",
    ],
    deliverables: [
      "Dynamic forms and validated inputs",
      "Listings with status updates",
      "Consistent UI across modules",
    ],
    relatedWork: [
      { label: "Gharda-New — Admin Panel / Dashboard", href: "/works" },
      {
        label: "Multi-School Management ERP — Multi-Tenant School ERP Platform",
        href: "/works",
      },
    ],
  },
  {
    id: "performance-optimization",
    number: "08",
    title: "Performance Optimization",
    description:
      "Making React applications feel quick by shipping less and rendering smarter.",
    tools: ["Code splitting", "Memoization", "Lazy loading", "Efficient state management"],
    useCases: [
      "Slow or heavy React screens",
      "Growing codebases that need discipline",
    ],
    deliverables: [
      "Targeted optimizations in the existing codebase",
      "Notes on what changed and why",
    ],
    relatedWork: [
      {
        label: "Multi-School Management ERP — Multi-Tenant School ERP Platform",
        href: "/works",
      },
      { label: "Guizye-Israel-New — Quiz Web Application", href: "/works" },
    ],
  },
  {
    id: "ui-implementation-from-design",
    number: "09",
    title: "UI Implementation from Design",
    description:
      "Faithful, responsive React builds from Figma designs.",
    tools: ["Figma", "React.js", "Tailwind CSS", "SCSS"],
    useCases: [
      "Design hand-off to production",
      "Turning UX specs into interactive screens",
    ],
    deliverables: [
      "Pixel-aware, responsive implementation",
      "Reusable components mapped to the design",
    ],
    relatedWork: [
      { label: "Gharda-New — Admin Panel / Dashboard", href: "/works" },
    ],
  },
];
