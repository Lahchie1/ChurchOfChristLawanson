import type { Metadata } from "next";
import "@/styles/resources.css";
import ResourcesClient from "@/components/ResourcesClient";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Access past weekly bulletins, sermon and teaching schedules, and study resources from Church of Christ, Lawanson.",
  keywords:
    "Church of Christ Lawanson resources, past church bulletins, sermon schedule, Bible study guides",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Resources | Church of Christ, Lawanson",
    description:
      "Access past weekly bulletins, sermon and teaching schedules, and study resources from Church of Christ, Lawanson.",
    url: "/resources",
  },
  twitter: {
    title: "Resources | Church of Christ, Lawanson",
    description:
      "Access past weekly bulletins, sermon and teaching schedules, and study resources from Church of Christ, Lawanson.",
  },
};

export default function Page() {
  return <ResourcesClient />;
}
