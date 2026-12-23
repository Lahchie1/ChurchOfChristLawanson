import type { Metadata } from "next";
import { Suspense } from "react";
import "@/styles/contact.css";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Church of Christ, Lawanson for prayer requests, Bible studies, counseling, or membership inquiries. Located at 9/11 Odubiyi Street, Ikate, Surulere, Lagos.",
  keywords:
    "Contact Church of Christ Lawanson, prayer request Lawanson church, Bible study inquiry Surulere",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Church of Christ, Lawanson",
    description:
      "Contact Church of Christ, Lawanson for prayer requests, Bible studies, counseling, or membership inquiries.",
    url: "/contact",
  },
  twitter: {
    title: "Contact Us | Church of Christ, Lawanson",
    description:
      "Contact Church of Christ, Lawanson for prayer requests, Bible studies, counseling, or membership inquiries.",
  },
};

export default function Page() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "4rem 0" }}>Loading...</div>}>
      <ContactClient />
    </Suspense>
  );
}
