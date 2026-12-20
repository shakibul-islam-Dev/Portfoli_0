export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  year: string;
  href?: string;
  highlights: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
};

export type AboutContent = {
  headline: string;
  paragraphs: string[];
  stats: { label: string; value: string }[];
  principles: string[];
};

export type Philosophy = {
  title: string;
  items: { title: string; description: string }[];
};

export type HomeContent = {
  name: string;
  role: string;
  summary: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  capabilities: { title: string; description: string }[];
};

export type SiteContent = {
  home: HomeContent;
  about: AboutContent;
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
  philosophy: Philosophy;
};
