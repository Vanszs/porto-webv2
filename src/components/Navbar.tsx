"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const navLinks = [
  { href: "#work", label: "01 Project" },
  { href: "#experience", label: "02 Experience" },
  { href: "#stack", label: "03 Stack" },
  { href: "#education", label: "04 Education" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        isScrolled
          ? "bg-background-dark/95 border-divider backdrop-blur-xl"
          : "bg-background-dark border-divider/80"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="text-primary text-2xl select-none">⬡</span>
          <span className="text-xl font-black tracking-tighter uppercase text-white">
            {profile.shortName}
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10 text-[11px] font-semibold tracking-[0.24em] uppercase opacity-80">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b border-transparent pb-1 hover:text-primary hover:border-primary hover:opacity-100 transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href={`mailto:${profile.email}`}
          className="hidden md:inline-flex border border-primary text-primary px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
        >
          Contact
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white opacity-70 hover:opacity-100"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-background-dark/95 backdrop-blur-md border-t border-divider px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-[11px] font-semibold tracking-[0.24em] uppercase opacity-80 hover:text-primary hover:opacity-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex mt-2 border border-primary text-primary px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
