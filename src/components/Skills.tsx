"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { techStack } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Languages: "#c4a882",
  "Machine Learning": "#7e8e9e",
  "Full-Stack": "#7a9e7e",
  "Blockchain & Infra": "#9e9a7e",
};

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      style={{ backgroundColor: "var(--bg)" }}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <span
            className="section-label"
            style={{ color: "var(--accent)", borderColor: "var(--accent)" }}
          >
            04 — Stack
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            Tools &{" "}
            <span style={{ color: "var(--accent)" }}>Technologies</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            A curated cross-section of the technologies I work with daily —
            spanning AI, autonomous systems, full-stack, and blockchain.
          </p>
        </motion.div>

        {/* Category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((cat, i) => {
            const color = categoryColors[cat.category] ?? "var(--accent)";
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: 0.1 + i * 0.08,
                }}
                style={{ backgroundColor: "var(--bg-card)" }}
                className="rounded-2xl p-6 flex flex-col gap-5 hover-lift"
              >
                {/* Category header */}
                <div className="flex items-center gap-3">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <span
                    className="text-xs font-mono uppercase tracking-widest"
                    style={{ color }}
                  >
                    {cat.category}
                  </span>
                </div>

                {/* Items */}
                <ul className="flex flex-col gap-3">
                  {cat.items.map((item) => {
                    const parts = item.split(" / ");
                    return (
                      <li key={item} className="flex flex-wrap gap-x-2 gap-y-1">
                        {parts.map((part, j) => (
                          <span key={part} className="flex items-center gap-2">
                            <span
                              className="text-sm font-medium"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {part}
                            </span>
                            {j < parts.length - 1 && (
                              <span
                                className="text-xs opacity-30"
                                style={{ color: "var(--text-secondary)" }}
                              >
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </li>
                    );
                  })}
                </ul>

                {/* Decorative bottom line */}
                <motion.div
                  className="mt-auto h-px"
                  style={{ backgroundColor: color, opacity: 0.2 }}
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    delay: 0.3 + i * 0.1,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
          className="mt-12 text-center text-xs font-mono uppercase tracking-widest"
          style={{ color: "var(--text-muted)" }}
        >
          Always learning — always shipping
        </motion.p>
      </div>
    </section>
  );
}
