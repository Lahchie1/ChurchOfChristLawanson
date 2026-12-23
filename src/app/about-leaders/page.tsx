import type { Metadata } from "next";
import "@/styles/about-leaders.css";
import LeadersClient from "@/components/LeadersClient";

export const metadata: Metadata = {
  title: "Church Leaders",
  description:
    "Meet the leadership team, ministry coordinators, and zonal leaders serving the Church of Christ, Lawanson.",
  keywords:
    "Church of Christ Lawanson leaders, zonal leaders Surulere, ministry coordinators",
  alternates: { canonical: "/about-leaders" },
  openGraph: {
    title: "Church Leaders | Church of Christ, Lawanson",
    description:
      "Meet the leadership team, ministry coordinators, and zonal leaders serving the Church of Christ, Lawanson.",
    url: "/about-leaders",
  },
  twitter: {
    title: "Church Leaders | Church of Christ, Lawanson",
    description:
      "Meet the leadership team, ministry coordinators, and zonal leaders serving the Church of Christ, Lawanson.",
  },
};

export default function Page() {
  return <LeadersClient />;
}
