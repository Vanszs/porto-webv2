import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bevantyo Satria | Full-Stack & ML Engineer",
  description:
    "Machine Learning Engineer, Full-Stack Developer, and Autonomous Systems Specialist with 3+ years building end-to-end intelligent solutions across AI, robotics, blockchain, and web technologies.",
  openGraph: {
    title: "Bevantyo Satria | Full-Stack & ML Engineer",
    description: "Portfolio of Bevantyo Satria Pinandhita",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background-dark text-slate-100 font-display antialiased">
        {children}
      </body>
    </html>
  );
}
