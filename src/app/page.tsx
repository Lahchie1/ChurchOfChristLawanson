import type { Metadata } from "next";
import "@/styles/index.css";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Church of Christ, Lawanson | The Pillar and Ground of the Truth",
  },
  description:
    "Welcome to Church of Christ, Lawanson (Ikate, Surulere, Lagos) — The Pillar and Ground of the Truth (1 Timothy 3:15). Join us for New Testament worship, Bible study, and fellowship.",
  keywords:
    "Church of Christ Lawanson, Church of Christ Ikate Surulere, New Testament Church Lagos, Christian worship Lawanson, Bible study Surulere",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Church of Christ, Lawanson | The Pillar and Ground of the Truth",
    description:
      "Welcome to Church of Christ, Lawanson (Ikate, Surulere, Lagos) — The Pillar and Ground of the Truth (1 Timothy 3:15). Join us for New Testament worship, Bible study, and fellowship.",
    url: "/",
  },
  twitter: {
    title: "Church of Christ, Lawanson | The Pillar and Ground of the Truth",
    description:
      "Welcome to Church of Christ, Lawanson (Ikate, Surulere, Lagos) — The Pillar and Ground of the Truth (1 Timothy 3:15). Join us for New Testament worship, Bible study, and fellowship.",
  },
};

const churchJsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: "Church of Christ, Lawanson",
  alternateName: "COC Lawanson",
  description:
    "The Pillar and Ground of the Truth (1 Timothy 3:15) — A New Testament Church of Christ congregation in Ikate, Surulere, Lagos, Nigeria.",
  url: "https://coclawanson.netlify.app/",
  logo: "https://coclawanson.netlify.app/assets/Images/COCL-Logomark.png",
  image: "https://coclawanson.netlify.app/assets/Images/COCL-Logomark.png",
  email: "coclawanson@yahoo.com",
  telephone: ["+2348069553181", "+2347014950046", "+2347049172845"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "9/11 Odubiyi Street, Ikate",
    addressLocality: "Surulere",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  sameAs: ["https://www.youtube.com/@coclawanson"],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(churchJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
