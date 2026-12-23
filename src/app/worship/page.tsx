import type { Metadata } from "next";
import "@/styles/worship.css";
import WorshipClient from "@/components/WorshipClient";

export const metadata: Metadata = {
  title: "Worship & Services",
  description:
    "Join Church of Christ, Lawanson for Sunday School (8:45 AM), Morning Worship (10:15 AM), Evening Worship (6:00 PM), and mid-week Bible studies in Ikate, Surulere, Lagos.",
  keywords:
    "Church of Christ Lawanson worship times, Sunday service Surulere, midweek Bible study Lawanson",
  alternates: { canonical: "/worship" },
  openGraph: {
    title: "Worship & Services | Church of Christ, Lawanson",
    description:
      "Join Church of Christ, Lawanson for Sunday School (8:45 AM), Morning Worship (10:15 AM), Evening Worship (6:00 PM), and mid-week Bible studies in Ikate, Surulere, Lagos.",
    url: "/worship",
  },
  twitter: {
    title: "Worship & Services | Church of Christ, Lawanson",
    description:
      "Join Church of Christ, Lawanson for Sunday School (8:45 AM), Morning Worship (10:15 AM), Evening Worship (6:00 PM), and mid-week Bible studies in Ikate, Surulere, Lagos.",
  },
};

export default function Page() {
  return <WorshipClient />;
}
