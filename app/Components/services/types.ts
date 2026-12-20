export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  tools: string[];
  useCases: string[];
  deliverables: string[];
  relatedWork?: { label: string; href: string }[];
  note?: string;
};
