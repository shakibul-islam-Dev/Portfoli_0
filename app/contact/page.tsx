import type { Metadata } from "next";
import { ContactSection } from "../Components/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Shakibul Islam to discuss frontend, React, MERN stack, or full stack projects.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
