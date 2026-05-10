"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "3+", label: "Years building" },
  { value: "15+", label: "Roles & projects" },
  { value: "2nd", label: "KKCTBN & KKI" },
  { value: "40%", label: "Dev time saved" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="px-8 md:px-16 lg:px-24 py-24 md:py-36"
      style={{ borderBottom: "1px solid var(--border-subtle)" }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left — section label + heading + landscape image */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="section-label mb-8"
          >
            About
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="font-light leading-tight"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "var(--text-primary)",
              letterSpacing: "-0.02em",
            }}
          >
            Engineer by craft,<br />
            <span style={{ color: "var(--accent)" }}>builder by instinct.</span>
          </motion.h2>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mt-8 mb-8 origin-left"
            style={{ height: "1px", backgroundColor: "var(--border)", width: "120px" }}
          />

          {/* Landscape editorial image placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="relative overflow-hidden rounded-sm w-full"
            style={{
              aspectRatio: "16/9",
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            {/* Grid texture */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(var(--border-subtle) 1px, transparent 1px),
                  linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)
                `,
                backgroundSize: "24px 24px",
                opacity: 0.45,
              }}
            />
            {/* Center content */}
            <div className="absolute inset-0 flex flex-row items-center justify-center gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "var(--border)", opacity: 0.6 }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <p
                className="text-xs tracking-widest uppercase"
                style={{ color: "var(--text-muted)", letterSpacing: "0.2em" }}
              >
                Photo
              </p>
            </div>
            {/* Accent corners */}
            <div
              className="absolute top-0 left-0 w-7 h-7"
              style={{
                borderTop: "2px solid var(--accent)",
                borderLeft: "2px solid var(--accent)",
                opacity: 0.5,
              }}
            />
            <div
              className="absolute bottom-0 right-0 w-7 h-7"
              style={{
                borderBottom: "2px solid var(--accent)",
                borderRight: "2px solid var(--accent)",
                opacity: 0.5,
              }}
            />
          </motion.div>
        </div>

        {/* Right — bio text + stats */}
        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-base leading-loose font-light"
            style={{ color: "var(--text-secondary)" }}
          >
            I study Computer Science at UPN Veteran Jawa Timur with a focus on autonomous
            systems and AI — and I run a parallel degree in Management at Universitas
            Terbuka. I work at the intersection of hardware, software, and intelligence:
            building ROS2 drones, shipping production web apps, fine-tuning LLMs, and
            writing Solidity contracts.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="text-base leading-loose font-light"
            style={{ color: "var(--text-secondary)" }}
          >
            I care deeply about systems that are reliable under pressure — drones that
            don&apos;t crash, apps that stay up, AI that actually helps. I&apos;ve shipped for
            government clients, national robotics competitions, and Web3 startups.
          </motion.p>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="grid grid-cols-2 gap-6 pt-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="p-5 rounded-sm"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <p
                  className="text-3xl font-light mb-1"
                  style={{ color: "var(--accent)", letterSpacing: "-0.03em" }}
                >
                  {s.value}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
