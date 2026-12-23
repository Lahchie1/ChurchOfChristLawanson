import type { Metadata } from "next";
import "@/styles/about-history.css";
import HistoryClient from "@/components/HistoryClient";

export const metadata: Metadata = {
  title: "Our History",
  description:
    "Explore the history of Church of Christ, Lawanson from its establishment in December 1965 through over five decades of gospel work in Lagos.",
  keywords:
    "Church of Christ Lawanson history, Itire 1965, Lagos School of Preaching, church planting Lagos",
  alternates: { canonical: "/about-history" },
  openGraph: {
    title: "Our History | Church of Christ, Lawanson",
    description:
      "Explore the history of Church of Christ, Lawanson from its establishment in December 1965 through over five decades of gospel work in Lagos.",
    url: "/about-history",
  },
  twitter: {
    title: "Our History | Church of Christ, Lawanson",
    description:
      "Explore the history of Church of Christ, Lawanson from its establishment in December 1965 through over five decades of gospel work in Lagos.",
  },
};

export default function Page() {
  return <HistoryClient />;
}
