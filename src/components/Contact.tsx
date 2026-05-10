"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ExternalLink, ArrowUpRight, FileText, Award } from "lucide-react";
import { profile, certifications, publications, education } from "@/lib/data";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const links = [
    {
      Icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      Icon: ExternalLink,
      label: "LinkedIn",
      value: "bevansatria",
      href: profile.linkedin,
    },
    {
      Icon: ExternalLink,
      label: "GitHub",
      value: "Vanszs",
      href: profile.github,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      style={{ backgroundColor: "var(--bg-card)" }}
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
            05 — Contact
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            Let&apos;s{" "}
            <span style={{ color: "var(--accent)" }}>Connect</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Open to collaborations, opportunities, and interesting conversations.
            Reach out — I&apos;ll get back to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — contact links + education */}
          <div className="flex flex-col gap-4">
            {links.map(({ Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 + i * 0.08 }}
                style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
                className="group flex items-center gap-4 p-5 rounded-2xl border hover-lift"
              >
                <span
                  className="p-2.5 rounded-xl flex-shrink-0"
                  style={{ backgroundColor: "var(--bg-card)" }}
                >
                  <Icon size={18} style={{ color: "var(--accent)" }} />
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-xs font-mono uppercase tracking-widest mb-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {value}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--accent)" }}
                />
              </motion.a>
            ))}

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.35 }}
              className="mt-4"
            >
              <p
                className="text-xs font-mono uppercase tracking-widest mb-3"
                style={{ color: "var(--text-muted)" }}
              >
                Education
              </p>
              <div className="flex flex-col gap-3">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    style={{ borderColor: "var(--border)" }}
                    className="border-l-2 pl-4"
                  >
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {edu.degree}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {edu.institution} · {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — certifications + publications */}
          <div className="flex flex-col gap-8">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Award size={14} style={{ color: "var(--accent)" }} />
                <p
                  className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: "var(--text-muted)" }}
                >
                  Certifications
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    style={{
                      backgroundColor: "var(--bg)",
                      borderColor: "var(--border)",
                    }}
                    className="rounded-xl p-4 border"
                  >
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {cert.title}
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Publications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <FileText size={14} style={{ color: "var(--accent)" }} />
                <p
                  className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: "var(--text-muted)" }}
                >
                  Publications
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {publications.map((pub, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: "var(--bg)",
                      borderColor: "var(--border)",
                    }}
                    className="rounded-xl p-4 border"
                  >
                    <p
                      className="text-xs font-mono uppercase tracking-widest mb-1.5"
                      style={{ color: "var(--accent)" }}
                    >
                      {pub.type}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {pub.title}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          style={{ borderColor: "var(--border)" }}
          className="mt-20 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            © 2025 Bevantyo Satria Pinandhita. Built with Next.js & Tailwind.
          </p>
          <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            Surabaya, East Java — Indonesia
          </p>
        </motion.div>
      </div>
    </section>
  );
}
