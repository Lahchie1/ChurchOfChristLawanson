import type { Metadata, Viewport } from "next";
import "@/styles/styles.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const viewport: Viewport = {
  themeColor: "#1a237e",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://coclawanson.netlify.app"),
  title: {
    default: "Church of Christ, Lawanson | The Pillar and Ground of the Truth",
    template: "%s | Church of Christ, Lawanson",
  },
  description:
    "Welcome to Church of Christ, Lawanson (Ikate, Surulere, Lagos) — The Pillar and Ground of the Truth (1 Timothy 3:15). Join us for New Testament worship, Bible study, and fellowship.",
  authors: [{ name: "Church of Christ, Lawanson" }],
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/assets/svgs/COCL-Logomark.svg", type: "image/svg+xml" },
      { url: "/assets/Images/COCL-Logomark.png", type: "image/png" },
    ],
    apple: "/assets/Images/COCL-Logomark.png",
  },
  openGraph: {
    type: "website",
    siteName: "Church of Christ, Lawanson",
    locale: "en_NG",
    images: [
      {
        url: "/assets/Images/COCL-Logomark.png",
        alt: "Church of Christ, Lawanson Logomark",
      },
    ],
  },
  twitter: {
    card: "summary",
    images: ["/assets/Images/COCL-Logomark.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
