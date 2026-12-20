import type { Metadata } from "next";
import { Services } from "../Components/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services offered by Shakibul Islam — frontend development, React applications, MERN stack, API integration, dashboards, performance optimization, and UI implementation.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <Services />;
}
