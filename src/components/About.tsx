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
        {/* Left — section label + heading */}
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
            className="mt-10 origin-left"
            style={{ height: "1px", backgroundColor: "var(--border)", width: "120px" }}
          />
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
            don't crash, apps that stay up, AI that actually helps. I've shipped for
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
