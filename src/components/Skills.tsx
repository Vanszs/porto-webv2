"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    id: "01",
    label: "Programming Languages",
    color: "#c4a882",
    items: ["Python", "TypeScript", "JavaScript", "Dart", "SQL", "Solidity"],
  },
  {
    id: "02",
    label: "Frontend, Mobile & Full-Stack",
    color: "#9e9a7e",
    items: ["Next.js", "React", "Flutter", "Node.js", "FastAPI", "Express.js", "REST API", "Socket.IO", "Riverpod"],
  },
  {
    id: "03",
    label: "AI & LLM Engineering",
    color: "#7e8e9e",
    items: ["LLM APIs", "LangChain", "LangGraph", "RAG Pipeline", "Prompt Engineering", "Structured Output", "AI Workflow Automation", "Multi-Agent Systems"],
  },
  {
    id: "04",
    label: "Machine Learning & Computer Vision",
    color: "#9e7e8e",
    items: ["TensorFlow", "PyTorch", "TensorRT", "Computer Vision", "Object Detection", "Generative AI", "GANs", "Model Training", "Inference Optimization", "Evolutionary Algorithms"],
  },
  {
    id: "05",
    label: "IoT, Robotics & Edge AI",
    color: "#7a9e7e",
    items: ["ROS2", "Jetson Nano", "ESP32", "LoRa", "Embedded Linux", "Edge AI", "Telemetry Systems", "Real-Time Monitoring"],
  },
  {
    id: "06",
    label: "Database & Backend Infrastructure",
    color: "#9e8a7e",
    items: ["PostgreSQL", "MySQL", "Redis"],
  },
  {
    id: "07",
    label: "DevOps & Cloud Infrastructure",
    color: "#7e9e9a",
    items: ["Docker", "VPS", "Cloudflare", "Git", "GitHub Actions", "GitOps", "CI/CD", "SSH Tunneling", "Linux"],
  },
  {
    id: "08",
    label: "Realtime & Streaming Systems",
    color: "#9e9a7e",
    items: ["WebSocket", "RTMP", "FFmpeg", "Real-Time Telemetry"],
  },
  {
    id: "09",
    label: "Blockchain Development",
    color: "#9e9a7a",
    items: ["Solidity", "Hardhat", "Foundry"],
  },
  {
    id: "10",
    label: "Software Engineering & Workflow",
    color: "#8e7e9e",
    items: ["System Architecture", "API Design", "Offline-First Architecture", "Scalable Systems", "AI-Assisted Development", "Agile Development"],
  },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      style={{ backgroundColor: "var(--bg)", borderBottom: "1px solid var(--border-subtle)" }}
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
            A curated cross-section — spanning AI, autonomous systems, full-stack, and blockchain.
          </p>
        </motion.div>

        {/* Two-column editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 + i * 0.06 }}
              className="py-6 px-0 lg:px-8 flex flex-col gap-3"
              style={{
                borderBottom: "1px solid var(--border-subtle)",
                borderRight: i % 2 === 0 ? "1px solid var(--border-subtle)" : "none",
              }}
            >
              {/* Category header row */}
              <div className="flex items-center gap-3">
                <span
                  className="text-xs font-mono"
                  style={{ color: "var(--text-muted)" }}
                >
                  {cat.id}
                </span>
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: cat.color, opacity: 0.3 }}
                />
              </div>

              <h3
                className="text-xs font-mono uppercase tracking-widest"
                style={{ color: cat.color }}
              >
                {cat.label}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-1">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-sm"
                    style={{
                      backgroundColor: `${cat.color}12`,
                      color: "var(--text-primary)",
                      border: `1px solid ${cat.color}28`,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }}
          className="mt-12 text-center text-xs font-mono uppercase tracking-widest"
          style={{ color: "var(--text-muted)" }}
        >
          Always learning — always shipping
        </motion.p>
      </div>
    </section>
  );
}
