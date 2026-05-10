"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    index: "01",
    title: "Autonomous Drone System",
    subtitle: "PIMNAS 2025 · National Championship",
    description:
      "End-to-end ROS2 drone system with PSO route optimization, ORCA collision avoidance, and a Next.js VPS monitoring dashboard. Solo programmer across all subsystems.",
    tags: ["ROS2", "PSO", "ORCA", "Next.js", "VPS"],
    year: "2025",
    category: "Robotics / Autonomous Systems",
    featured: true,
  },
  {
    index: "02",
    title: "VTOL Drone Stack",
    subtitle: "KRTI 2025 · National Competition",
    description:
      "Full ROS2 Foxy stack on Jetson Nano with MAVLink protocol, multi-sensor fusion, and secure VPS reverse-tunnel for remote operation. Solo programmer.",
    tags: ["ROS2 Foxy", "Jetson Nano", "MAVLink", "Sensor Fusion"],
    year: "2025",
    category: "Embedded / Autonomous Systems",
    featured: true,
  },
  {
    index: "03",
    title: "NasDem Election Dashboard",
    subtitle: "AI-Augmented Full Stack · Government",
    description:
      "Custom admin panel with election data aggregation, Redis background jobs, RBAC, and Cloudflare-integrated VPS deployment. 40% dev timeline reduction via AI-assisted prototyping. 99.9% uptime.",
    tags: ["Next.js", "Redis", "MySQL", "Cloudflare", "RBAC"],
    year: "2025",
    category: "Full-Stack / Government",
    featured: false,
  },
  {
    index: "04",
    title: "IoT Landslide Monitoring",
    subtitle: "PT. IGS Indonesia Group · ML + IoT",
    description:
      "ML + IoT integration for early landslide detection. Flutter mobile app with real-time sensor visualization, offline-first architecture, and robust state management.",
    tags: ["Flutter", "TensorFlow", "IoT", "Python"],
    year: "2025",
    category: "Machine Learning / IoT",
    featured: false,
  },
  {
    index: "05",
    title: "Autonomous Ship (ASV)",
    subtitle: "KKCTBN 2023 · KKI 2024 · 2nd Place",
    description:
      "Led ASV division team to 2nd place at two consecutive international maritime robotics championships. Collaborated with Puspresnas on national maritime tech advancement.",
    tags: ["ROS", "Maritime", "Robotics", "Leadership"],
    year: "2022–2024",
    category: "Robotics / Leadership",
    featured: false,
  },
  {
    index: "06",
    title: "Blockchain Marketplace",
    subtitle: "Seeds · Diamante Blockchain",
    description:
      "Decentralized NFT marketplace on Diamante blockchain — minting, listing, and trading flows. Also built Solidity + Rust-based Solana smart contracts at ArcalisAI.",
    tags: ["Solidity", "Rust", "Solana", "NFT"],
    year: "2024–2025",
    category: "Blockchain / Web3",
    featured: false,
  },
];

function ProjectCard({ project, i }: { project: typeof projects[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.06, ease: "easeOut" }}
      className="group relative p-7 rounded-sm hover-lift cursor-default"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      {/* Featured badge */}
      {project.featured && (
        <span
          className="absolute top-4 right-4 text-xs px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: "var(--accent-subtle)",
            color: "var(--accent)",
            border: "1px solid var(--accent-dim)",
            letterSpacing: "0.1em",
            fontSize: "0.6rem",
          }}
        >
          FEATURED
        </span>
      )}

      {/* Index */}
      <span
        className="text-xs font-mono mb-4 block"
        style={{ color: "var(--text-muted)" }}
      >
        {project.index}
      </span>

      {/* Title */}
      <h3
        className="text-lg font-light mb-1 leading-snug transition-colors duration-200"
        style={{ color: "var(--text-primary)", letterSpacing: "-0.01em" }}
      >
        {project.title}
      </h3>

      {/* Subtitle */}
      <p className="text-xs mb-4" style={{ color: "var(--accent)", letterSpacing: "0.05em" }}>
        {project.subtitle}
      </p>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-6 line-clamp-3"
        style={{ color: "var(--text-secondary)" }}
      >
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-sm"
            style={{
              backgroundColor: "var(--bg-hover)",
              color: "var(--text-muted)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-4"
        style={{ borderTop: "1px solid var(--border-subtle)" }}
      >
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          {project.category}
        </span>
        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
          {project.year}
        </span>
      </div>

      {/* Hover arrow */}
      <div
        className="absolute bottom-7 right-7 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ color: "var(--accent)" }}
      >
        <ArrowUpRight size={16} />
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="work"
      className="px-8 md:px-16 lg:px-24 py-24 md:py-36"
      style={{ borderBottom: "1px solid var(--border-subtle)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          ref={ref}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="section-label mb-4"
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="font-light"
              style={{
                fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              Things I&apos;ve built
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            {projects.length} projects
          </motion.p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <div
              key={project.index}
              className={
                i === 0
                  ? "md:col-span-2 lg:col-span-2"
                  : i === 3
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
              }
            >
              <ProjectCard project={project} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
