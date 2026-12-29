import type { Metadata } from "next";
import "@/styles/ministries-health.css";
import HealthClient from "@/components/HealthClient";

export const metadata: Metadata = {
  title: "Health Ministry",
  description:
    "Health Ministry at Church of Christ, Lawanson — promoting physical, mental, and spiritual wellness across the congregation.",
  keywords:
    "Health Ministry Church of Christ Lawanson, church wellness, health screening Surulere",
  alternates: { canonical: "/ministries-health" },
  openGraph: {
    title: "Health Ministry | Church of Christ, Lawanson",
    description:
      "Health Ministry at Church of Christ, Lawanson — promoting physical, mental, and spiritual wellness across the congregation.",
    url: "/ministries-health",
  },
  twitter: {
    title: "Health Ministry | Church of Christ, Lawanson",
    description:
      "Health Ministry at Church of Christ, Lawanson — promoting physical, mental, and spiritual wellness across the congregation.",
  },
};

export default function Page() {
  return <HealthClient />;
}
