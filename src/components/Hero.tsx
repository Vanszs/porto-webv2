"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

function FadeUp({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-end pb-20 px-8 md:px-16 lg:px-24"
      style={{ borderBottom: "1px solid var(--border-subtle)" }}
    >
      {/* Vertical accent text — top right */}
      <div
        className="absolute top-32 right-8 md:right-16 hidden md:flex flex-col items-center gap-3"
        style={{ color: "var(--text-muted)" }}
      >
        <span
          className="writing-vertical text-xs tracking-widest uppercase"
          style={{ letterSpacing: "0.25em" }}
        >
          Surabaya — Indonesia
        </span>
        <div className="w-px h-16" style={{ backgroundColor: "var(--border)" }} />
      </div>

      {/* Year index — top left */}
      <FadeUp delay={0.1} className="absolute top-28 left-8 md:left-16 lg:left-24">
        <span className="section-label">© 2026</span>
      </FadeUp>

      {/* Main identity */}
      <div className="max-w-5xl">
        <FadeUp delay={0.2}>
          <p className="section-label mb-6">
            Full-Stack · Machine Learning · Autonomous Systems
          </p>
        </FadeUp>

        <FadeUp delay={0.32}>
          <h1
            className="font-light leading-none mb-2"
            style={{
              fontSize: "clamp(3rem, 8vw, 7rem)",
              color: "var(--text-primary)",
              letterSpacing: "-0.02em",
            }}
          >
            Bevantyo
          </h1>
        </FadeUp>

        <FadeUp delay={0.42}>
          <h1
            className="font-light leading-none mb-12"
            style={{
              fontSize: "clamp(3rem, 8vw, 7rem)",
              color: "var(--accent)",
              letterSpacing: "-0.02em",
            }}
          >
            Satria
          </h1>
        </FadeUp>

        {/* Bio line */}
        <FadeUp delay={0.54}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p
              className="max-w-md text-base leading-relaxed font-light"
              style={{ color: "var(--text-secondary)" }}
            >
              Building intelligent systems that work in the real world — from
              autonomous drones to AI-driven web products. 3+ years across ML,
              full-stack, robotics, and blockchain.
            </p>

            <div
              className="flex items-center gap-3"
              style={{ color: "var(--text-muted)" }}
            >
              <span
                className="text-xs tracking-widest uppercase"
                style={{ letterSpacing: "0.18em" }}
              >
                Scroll
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={14} />
              </motion.div>
            </div>
          </div>
        </FadeUp>
      </div>

      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(var(--border-subtle) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.3,
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 0%, black 40%, transparent 100%)",
        }}
      />
    </section>
  );
}
