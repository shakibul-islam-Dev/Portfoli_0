export type ContactTopic =
  | "Frontend / React project"
  | "MERN stack project"
  | "Full stack project"
  | "Job opportunity"
  | "Something else";

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  topic: ContactTopic;
  message: string;
};
