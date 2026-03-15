import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/data";

const siteUrl = "https://bevansatria.my.id";
const defaultTitle = "Bevantyo Satria | Full-Stack & ML Engineer";
const defaultDescription =
  "Machine Learning Engineer, Full-Stack Developer, and Autonomous Systems Specialist with 3+ years building end-to-end intelligent solutions across AI, robotics, blockchain, and web technologies.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Bevantyo Satria",
  },
  description: defaultDescription,
  applicationName: "Bevantyo Satria Portfolio",
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Bevantyo Satria",
    "Machine Learning Engineer Indonesia",
    "Full Stack Developer Indonesia",
    "ROS2 Engineer",
    "Autonomous Drone Developer",
    "Next.js Portfolio",
    "AI Engineer Surabaya",
    "Blockchain Developer Indonesia",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName: "Bevantyo Satria Portfolio",
    locale: "en_US",
    type: "website",
    countryName: "Indonesia",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Bevantyo Satria Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    creator: "@Vanszs",
    images: ["/twitter-image"],
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    email: profile.email,
    jobTitle: profile.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surabaya",
      addressRegion: "East Java",
      addressCountry: "ID",
    },
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: [
      "Machine Learning",
      "Full-Stack Development",
      "Autonomous Systems",
      "ROS2",
      "Blockchain Engineering",
      "Computer Vision",
    ],
  };

  return (
    <html lang="en" className="dark">
      <body className="bg-background-dark text-slate-100 font-display antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
