import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bevansatria.dev"),
  title: "Bevantyo Satria — Full-Stack & ML Engineer",
  description:
    "Machine Learning Engineer, Full-Stack Developer, and Autonomous Systems Specialist with 3+ years building end-to-end intelligent solutions across AI, robotics, blockchain, and web technologies.",
  keywords: [
    "Bevantyo Satria",
    "Full-Stack Engineer",
    "Machine Learning",
    "ROS2",
    "Next.js",
    "TypeScript",
    "Blockchain",
    "Autonomous Systems",
    "Surabaya",
    "Indonesia",
  ],
  authors: [{ name: "Bevantyo Satria Pinandhita" }],
  creator: "Bevantyo Satria Pinandhita",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bevansatria.dev",
    title: "Bevantyo Satria — Full-Stack & ML Engineer",
    description:
      "Machine Learning Engineer, Full-Stack Developer, and Autonomous Systems Specialist.",
    siteName: "Bevantyo Satria Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bevantyo Satria — Full-Stack & ML Engineer",
    description:
      "Machine Learning Engineer, Full-Stack Developer, and Autonomous Systems Specialist.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
