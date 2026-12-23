import type { Metadata } from "next";
import "@/styles/ministries-evangelism.css";
import EvangelismClient from "@/components/EvangelismClient";

export const metadata: Metadata = {
  title: "Evangelism Ministry",
  description:
    "Explore the Evangelism Ministry at Church of Christ, Lawanson — street evangelism, annual Bible lectures, community outreach, and global missions.",
  keywords:
    "Church of Christ Lawanson Evangelism Ministry, Great Commission Lagos, Surulere Bible outreach",
  alternates: { canonical: "/ministries-evangelism" },
  openGraph: {
    title: "Evangelism Ministry | Church of Christ, Lawanson",
    description:
      "Explore the Evangelism Ministry at Church of Christ, Lawanson — street evangelism, annual Bible lectures, community outreach, and global missions.",
    url: "/ministries-evangelism",
  },
  twitter: {
    title: "Evangelism Ministry | Church of Christ, Lawanson",
    description:
      "Explore the Evangelism Ministry at Church of Christ, Lawanson — street evangelism, annual Bible lectures, community outreach, and global missions.",
  },
};

export default function Page() {
  return <EvangelismClient />;
}
