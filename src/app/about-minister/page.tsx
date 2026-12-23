import type { Metadata } from "next";
import "@/styles/about-minister.css";
import MinisterClient from "@/components/MinisterClient";

export const metadata: Metadata = {
  title: "Meet Our Minister",
  description:
    "Meet Bro. Ogbu Otola, Minister of the Church of Christ, Lawanson since 2018, faithfully teaching God's Word.",
  keywords:
    "Bro Ogbu Otola, Minister Church of Christ Lawanson, Evangelist Lawanson Lagos",
  alternates: { canonical: "/about-minister" },
  openGraph: {
    title: "Meet Our Minister | Church of Christ, Lawanson",
    description:
      "Meet Bro. Ogbu Otola, Minister of the Church of Christ, Lawanson since 2018, faithfully teaching God's Word.",
    url: "/about-minister",
  },
  twitter: {
    title: "Meet Our Minister | Church of Christ, Lawanson",
    description:
      "Meet Bro. Ogbu Otola, Minister of the Church of Christ, Lawanson since 2018, faithfully teaching God's Word.",
  },
};

export default function Page() {
  return <MinisterClient />;
}
