import type { Metadata } from "next";
import "@/styles/announcements.css";
import AnnouncementsClient from "@/components/AnnouncementsClient";

export const metadata: Metadata = {
  title: "Announcements & Bulletin",
  description:
    "View and download this week's Church Bulletin, read important congregation reminders, and stay updated with Church of Christ, Lawanson.",
  keywords:
    "Church of Christ Lawanson bulletin, weekly church announcements, Lawanson church news",
  alternates: { canonical: "/announcements" },
  openGraph: {
    title: "Announcements & Bulletin | Church of Christ, Lawanson",
    description:
      "View and download this week's Church Bulletin, read important congregation reminders, and stay updated with Church of Christ, Lawanson.",
    url: "/announcements",
  },
  twitter: {
    title: "Announcements & Bulletin | Church of Christ, Lawanson",
    description:
      "View and download this week's Church Bulletin, read important congregation reminders, and stay updated with Church of Christ, Lawanson.",
  },
};

export default function Page() {
  return <AnnouncementsClient />;
}
