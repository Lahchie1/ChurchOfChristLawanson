import type { Metadata } from "next";
import "@/styles/admin.css";
import AdminClient from "@/components/AdminClient";

export const metadata: Metadata = {
  title: "Admin Content Management",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AdminClient />;
}
