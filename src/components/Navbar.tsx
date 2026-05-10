"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#education", label: "Education" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-black/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[680px] mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-base font-medium text-black hover:opacity-70 transition-opacity">
          {profile.shortName}
        </a>

        <div className="hidden sm:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-500 hover:text-black transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="text-sm font-medium text-black underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}