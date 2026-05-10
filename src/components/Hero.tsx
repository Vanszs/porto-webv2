"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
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
      className="relative overflow-hidden"
      style={{
        height: "100svh",
        minHeight: "600px",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(var(--border-subtle) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.25,
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 100%)",
        }}
      />

      {/* ── TOP METADATA (absolute, floats above content) ── */}
      <FadeUp delay={0.1} className="absolute top-0 left-0 right-0 z-10 px-8 md:px-16 lg:px-24 pt-28">
        <div className="flex flex-col gap-1">
          <span className="section-label">© 2026</span>
          <p className="section-label" style={{ color: "var(--text-muted)" }}>
            Full-Stack · Machine Learning · Autonomous Systems
          </p>
        </div>
      </FadeUp>

      {/* ── VERTICAL LOCATION LABEL (absolute, far right, vertically centered) ── */}
      <div
        className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3 z-10"
        style={{ color: "var(--text-muted)" }}
      >
        <div className="w-px h-12" style={{ backgroundColor: "var(--border-subtle)" }} />
        <span
          className="writing-vertical text-xs uppercase"
          style={{ letterSpacing: "0.22em", opacity: 0.5 }}
        >
          Surabaya — Indonesia
        </span>
        <div className="w-px h-12" style={{ backgroundColor: "var(--border-subtle)" }} />
      </div>

      {/* ── MAIN CONTENT GRID ── */}
      <div className="h-full flex items-center px-8 md:px-16 lg:px-24 pr-8 lg:pr-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-0 items-center">

          {/* LEFT: identity block */}
          <div className="flex flex-col z-10">
            <FadeUp delay={0.25}>
              <h1
                className="font-light leading-none mb-1"
                style={{
                  fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)",
                  color: "var(--text-primary)",
                  letterSpacing: "-0.02em",
                }}
              >
                Bevantyo
              </h1>
            </FadeUp>

            <FadeUp delay={0.35}>
              <h1
                className="font-light leading-none mb-8"
                style={{
                  fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)",
                  color: "var(--accent)",
                  letterSpacing: "-0.02em",
                }}
              >
                Satria
              </h1>
            </FadeUp>

            <FadeUp delay={0.48}>
              <p
                className="text-sm leading-relaxed font-light max-w-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Building intelligent systems that work in the real world — from
                autonomous drones to AI-driven web products. 3+ years across ML,
                full-stack, robotics, and blockchain.
              </p>
            </FadeUp>
          </div>

          {/* RIGHT: portrait composition */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div
              className="relative"
              style={{
                width: "clamp(240px, 26vw, 360px)",
                height: "clamp(310px, 38vh, 460px)",
                maxHeight: "calc(100svh - 240px)",
              }}
            >
              {/* Decorative: offset thin frame behind */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="absolute"
                style={{
                  inset: 0,
                  top: "16px",
                  left: "16px",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "2px",
                  zIndex: 0,
                }}
              />

              {/* Decorative: subtle arc circle top-right */}
              <motion.svg
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.6 }}
                className="absolute pointer-events-none"
                style={{ top: "-36px", right: "-44px", zIndex: 0 }}
                width="120"
                height="120"
                viewBox="0 0 120 120"
                fill="none"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  stroke="var(--accent)"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="38"
                  stroke="var(--border)"
                  strokeWidth="0.5"
                  opacity="0.25"
                />
                <line x1="60" y1="6" x2="60" y2="20" stroke="var(--accent)" strokeWidth="0.8" opacity="0.35" />
                <line x1="114" y1="60" x2="100" y2="60" stroke="var(--accent)" strokeWidth="0.8" opacity="0.35" />
              </motion.svg>

              {/* Main portrait card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.38 }}
                className="absolute inset-0 overflow-hidden rounded-sm z-10"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border)",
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
                    opacity: 0.35,
                  }}
                />

                {/* Radial glow */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "radial-gradient(ellipse 65% 55% at 50% 48%, rgba(196,168,130,0.06) 0%, transparent 70%)",
                  }}
                />

                {/* Person icon */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div
                    className="flex items-center justify-center rounded-full"
                    style={{
                      width: "60px",
                      height: "60px",
                      backgroundColor: "rgba(196,168,130,0.07)",
                      border: "1px solid rgba(196,168,130,0.18)",
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      style={{ color: "var(--accent)", opacity: 0.65 }}
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <p
                    className="text-xs font-mono tracking-widest uppercase"
                    style={{ color: "var(--text-muted)", letterSpacing: "0.2em", opacity: 0.45 }}
                  >
                    Portrait
                  </p>
                </div>

                {/* Accent corners */}
                <div className="absolute top-0 left-0 w-8 h-8" style={{ borderTop: "1.5px solid var(--accent)", borderLeft: "1.5px solid var(--accent)", opacity: 0.55 }} />
                <div className="absolute top-0 right-0 w-8 h-8" style={{ borderTop: "1.5px solid var(--accent)", borderRight: "1.5px solid var(--accent)", opacity: 0.25 }} />
                <div className="absolute bottom-0 right-0 w-8 h-8" style={{ borderBottom: "1.5px solid var(--accent)", borderRight: "1.5px solid var(--accent)", opacity: 0.55 }} />
                <div className="absolute bottom-0 left-0 w-8 h-8" style={{ borderBottom: "1.5px solid var(--accent)", borderLeft: "1.5px solid var(--accent)", opacity: 0.25 }} />

                {/* Coordinate label */}
                <div className="absolute top-3 right-3">
                  <span className="text-xs font-mono" style={{ color: "var(--accent)", opacity: 0.25, letterSpacing: "0.08em" }}>
                    07.25°S 112.75°E
                  </span>
                </div>

                {/* Bottom annotation */}
                <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2">
                  <div className="h-px w-6" style={{ backgroundColor: "var(--border)" }} />
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)", opacity: 0.35, letterSpacing: "0.12em" }}>
                    Bevantyo Satria
                  </span>
                  <div className="h-px w-6" style={{ backgroundColor: "var(--border)" }} />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SCROLL INDICATOR (absolute bottom) ── */}
      <FadeUp delay={0.65} className="absolute bottom-8 left-8 md:left-16 lg:left-24 z-10">
        <div className="flex items-center gap-3" style={{ color: "var(--text-muted)" }}>
          <span className="text-xs tracking-widest uppercase" style={{ letterSpacing: "0.18em" }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={13} />
          </motion.div>
        </div>
      </FadeUp>

      {/* ── MOBILE: simpler photo (shown below text on small screens) ── */}
      <div className="lg:hidden absolute bottom-20 right-6 z-0 opacity-20">
        <div
          className="relative overflow-hidden rounded-sm"
          style={{
            width: "120px",
            height: "155px",
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ color: "var(--accent)" }}>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div className="absolute top-0 left-0 w-5 h-5" style={{ borderTop: "1px solid var(--accent)", borderLeft: "1px solid var(--accent)" }} />
          <div className="absolute bottom-0 right-0 w-5 h-5" style={{ borderBottom: "1px solid var(--accent)", borderRight: "1px solid var(--accent)" }} />
        </div>
      </div>
    </section>
  );
}
