import type { Metadata } from "next";
import "@/styles/give.css";
import GiveClient from "@/components/GiveClient";

export const metadata: Metadata = {
  title: "Give & Support",
  description:
    "Give and support the work of the Lord, church projects, evangelism, and benevolence at Church of Christ, Lawanson.",
  keywords:
    "Give to Church of Christ Lawanson, church offering UBA account, benevolence support Lawanson",
  alternates: { canonical: "/give" },
  openGraph: {
    title: "Give & Support | Church of Christ, Lawanson",
    description:
      "Give and support the work of the Lord, church projects, evangelism, and benevolence at Church of Christ, Lawanson.",
    url: "/give",
  },
  twitter: {
    title: "Give & Support | Church of Christ, Lawanson",
    description:
      "Give and support the work of the Lord, church projects, evangelism, and benevolence at Church of Christ, Lawanson.",
  },
};

export default function Page() {
  return <GiveClient />;
}
