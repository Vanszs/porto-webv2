"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const experiences = [
  {
    period: "Apr 2025 — Oct 2025",
    title: "Community Tech Lead & Founder",
    company: "BlockHood",
    description:
      "Built technical infrastructure, managed strategic partnerships, and scaled a blockchain-focused community ecosystem from zero to active execution.",
    active: false,
    domain: "Blockchain",
    role: "Community",
  },
  {
    period: "Jun 2024 — Present",
    title: "Discord Community Lead",
    company: "Venimee",
    description:
      "Scaled community operations, moderator workflows, and partnership collaboration for sustained engagement.",
    active: true,
    domain: "Community",
    role: "Community",
  },
  {
    period: "Jan 2025 — Dec 2025",
    title: "Autonomous Drone Solo Programmer",
    company: "Veteran Robotics · PIMNAS 2025",
    description:
      "Engineered complete ROS2 autonomous drone system, implemented PSO + ORCA navigation, and deployed a VPS-based Next.js control dashboard.",
    active: false,
    domain: "Robotics",
    role: "Engineer",
  },
  {
    period: "Jan 2025 — Oct 2025",
    title: "VTOL Drone Solo Programmer",
    company: "Veteran Robotics · KRTI 2025",
    description:
      "Built end-to-end ROS2 Foxy stack on Jetson Nano, integrated MAVLink + sensor fusion, set up secure reverse-tunnel remote ops.",
    active: false,
    domain: "Robotics",
    role: "Engineer",
  },
  {
    period: "Aug 2025 — Feb 2026",
    title: "AI-Augmented Full Stack Developer",
    company: "Partai Nasional Demokrat",
    description:
      "Reduced development timeline by 40% using AI-assisted prototyping. Built custom admin panel with election data aggregation, Redis background jobs, and VPS + Cloudflare deployment — 99.9% uptime.",
    active: false,
    domain: "Full-Stack",
    role: "Engineer",
  },
  {
    period: "Jul 2025",
    title: "Solo Flutter Developer",
    company: "Pemerintah Kota Surabaya",
    description:
      "Delivered Flutter app in accelerated 2-week cycle with offline-first architecture, API sync, and 4.8/5 pilot user satisfaction.",
    active: false,
    domain: "Mobile",
    role: "Engineer",
  },
  {
    period: "Jul 2025",
    title: "Solo Full-Stack Web Developer",
    company: "Pemerintah Kota Surabaya",
    description:
      "Developed and deployed a secure Next.js + TypeScript admin dashboard with RBAC, MySQL backend, and cross-platform API support.",
    active: false,
    domain: "Full-Stack",
    role: "Engineer",
  },
  {
    period: "Jan 2025 — Jul 2025",
    title: "Flutter & ML/IoT Developer",
    company: "PT. IGS Indonesia Group",
    description:
      "Developed responsive mobile apps for IoT landslide monitoring with real-time sensor visualization. Built ML + IoT workflows for early detection.",
    active: false,
    domain: "ML / IoT",
    role: "AI/ML Engineer",
  },
  {
    period: "Jan 2025 — May 2025",
    title: "AI Engineer",
    company: "ArcalisAI",
    description:
      "Developed GPT/DeepSeek-based AI systems, fine-tuned models, and integrated OpenAI + OpenRouter APIs for production workflows.",
    active: false,
    domain: "AI",
    role: "AI/ML Engineer",
  },
  {
    period: "Dec 2024 — May 2025",
    title: "Blockchain Developer",
    company: "ArcalisAI",
    description:
      "Developed Solidity smart contracts and Rust-based Solana migration contracts while leading technical delivery.",
    active: false,
    domain: "Blockchain",
    role: "Engineer",
  },
  {
    period: "Dec 2024 — Apr 2025",
    title: "Community Lead · Digital Marketing · Blockchain Dev",
    company: "Seeds",
    description:
      "Led community growth initiatives, executed digital marketing campaigns, and contributed to blockchain feature development for a fintech/investment platform.",
    active: false,
    domain: "Community",
    role: "Community",
  },
  {
    period: "Dec 2023 — May 2025",
    title: "Community Moderator",
    company: "CARV · Singapore",
    description:
      "Moderated and grew the CARV community over 1.5 years. Maintained engagement standards, handled community support, and coordinated with core team across Singapore operations.",
    active: false,
    domain: "Community",
    role: "Community",
  },
  {
    period: "Aug 2024 — Dec 2024",
    title: "Machine Learning Cohort",
    company: "Bangkit Academy — Google, Tokopedia, Gojek, Traveloka",
    description:
      "Advanced ML curriculum: Python, TensorFlow, Generative AI, GANs. Deployed IoT-based Computer Vision system achieving 25% improvement in detection accuracy for SME production environments.",
    active: false,
    domain: "ML",
    role: "AI/ML Engineer",
  },
  {
    period: "2023 — 2024",
    title: "Research & Development Staff · Event Organizer · Vice Coordinator",
    company: "BEM Fasilkom UPN Veteran Jawa Timur",
    description:
      "R&D Staff driving internal tech initiatives. Organized 'Fasilkom Talk #4' seminar series. Vice Coordinator for 'Loka Karya' workshop program.",
    active: false,
    domain: "Community",
    role: "Community",
  },
  {
    period: "Nov 2022 — Nov 2024",
    title: "Autonomous Ship Team President",
    company: "Veteran Robotics",
    description:
      "Led ASV team to 2nd place at KKCTBN 2023 and KKI 2024 international maritime robotics championships. Collaborated with Puspresnas.",
    active: false,
    domain: "Robotics",
    role: "Engineer",
  },
  {
    period: "May 2021 — Jul 2021",
    title: "Junior Web Developer & Marketing",
    company: "PT Imersa Solusi Teknologi",
    description:
      "Built web features and supported digital marketing campaigns. Early career role combining frontend development with growth marketing tasks.",
    active: false,
    domain: "Full-Stack",
    role: "Engineer",
  },
];

const domainColors: Record<string, string> = {
  Robotics: "#7a9e7e",
  "Full-Stack": "#9e9a7e",
  ML: "#9e7e8e",
  "ML / IoT": "#9e7e8e",
  AI: "#7e8e9e",
  Blockchain: "#9e9a7a",
  Mobile: "#7e9e9a",
  Community: "#9e8a7e",
};

const INITIAL_SHOW = 6;

type FilterType = "All" | "Engineer" | "AI/ML Engineer" | "Community";
const FILTERS: FilterType[] = ["All", "Engineer", "AI/ML Engineer", "Community"];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filtered =
    activeFilter === "All"
      ? experiences
      : experiences.filter((e) => e.role === activeFilter);

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_SHOW);

  return (
    <section
      id="experience"
      className="px-8 md:px-16 lg:px-24 py-24 md:py-36"
      style={{ borderBottom: "1px solid var(--border-subtle)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={ref} className="mb-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="section-label mb-4"
          >
            Experience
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
            Where I&apos;ve worked
          </motion.h2>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => { setActiveFilter(f); setShowAll(false); }}
              className="text-xs px-3 py-1.5 rounded-sm transition-all duration-200"
              style={{
                backgroundColor:
                  activeFilter === f ? "var(--accent)" : "var(--bg-card)",
                color:
                  activeFilter === f ? "var(--bg)" : "var(--text-muted)",
                border:
                  activeFilter === f
                    ? "1px solid var(--accent)"
                    : "1px solid var(--border-subtle)",
                letterSpacing: "0.1em",
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px hidden md:block"
            style={{ backgroundColor: "var(--border-subtle)" }}
          />

          <div className="space-y-0">
            {visible.map((exp, i) => (
              <ExperienceRow key={`${exp.title}-${exp.company}`} exp={exp} i={i} />
            ))}
          </div>
        </div>

        {/* Show more */}
        {!showAll && filtered.length > INITIAL_SHOW && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 md:pl-8"
          >
            <button
              onClick={() => setShowAll(true)}
              className="text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: "var(--text-muted)", letterSpacing: "0.18em" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              Show all {filtered.length} roles →
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function ExperienceRow({
  exp,
  i,
}: {
  exp: (typeof experiences)[0];
  i: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const dotColor = domainColors[exp.domain] ?? "var(--text-muted)";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.04, ease: "easeOut" }}
      className="relative md:pl-8 py-7"
      style={{ borderBottom: "1px solid var(--border-subtle)" }}
    >
      {/* Dot on the timeline */}
      <div
        className="absolute left-0 top-[2.2rem] w-1.5 h-1.5 rounded-full -translate-x-[2.5px] hidden md:block"
        style={{ backgroundColor: dotColor }}
      />

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr_auto] gap-3 md:gap-8 items-start">
        {/* Period */}
        <p
          className="text-xs font-mono leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {exp.period}
        </p>

        {/* Main content */}
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h3
              className="text-sm font-normal"
              style={{ color: "var(--text-primary)" }}
            >
              {exp.title}
            </h3>
            {exp.active && (
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: "rgba(122,158,126,0.12)",
                  color: "var(--green)",
                  border: "1px solid rgba(122,158,126,0.3)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.1em",
                }}
              >
                ACTIVE
              </span>
            )}
          </div>
          <p className="text-xs mb-2" style={{ color: "var(--accent)" }}>
            {exp.company}
          </p>
          <p
            className="text-sm leading-relaxed font-light"
            style={{ color: "var(--text-secondary)" }}
          >
            {exp.description}
          </p>
        </div>

        {/* Domain badge */}
        <span
          className="text-xs px-2 py-1 rounded-sm whitespace-nowrap self-start"
          style={{
            backgroundColor: "var(--bg-card)",
            color: dotColor,
            border: `1px solid ${dotColor}30`,
          }}
        >
          {exp.domain}
        </span>
      </div>
    </motion.div>
  );
}
