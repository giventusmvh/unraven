"use client";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

const SERVICES = [
  {
    num: "01",
    title: "Enterprise Software Development",
    badge: "SYSTEMS ARCHITECTURE",
    desc: "Robust, scalable systems architected for growth. From greenfield builds to legacy modernization, we handle the full engineering lifecycle — infrastructure, APIs, and everything in between.",
    tags: [
      "Cloud Infrastructure",
      "Microservices",
      "API Design",
      "DevOps",
      "CI/CD",
    ],
    metric: "40+",
    metricLabel: "projects delivered",
  },
  {
    num: "02",
    title: "Web & Mobile Engineering",
    badge: "DIGITAL PRODUCTS",
    desc: "Precision-crafted digital products across web and native mobile platforms. Built for performance, designed for humans. From design system to deployment.",
    tags: ["Next.js", "React Native", "TypeScript", "iOS", "Android"],
    metric: "8+",
    metricLabel: "years building",
  },
  {
    num: "03",
    title: "Technology & AI Consultation",
    badge: "STRATEGIC ADVISORY",
    desc: "Strategic guidance on technology adoption and AI integration. We help organizations make decisions that compound over time — not just solve for today.",
    tags: [
      "AI Integration",
      "Tech Strategy",
      "Architecture Review",
      "Roadmapping",
    ],
    metric: "24h",
    metricLabel: "response time",
  },
] as const;

const CAPABILITIES = [
  "TypeScript",
  "Python",
  "Go",
  "React",
  "Next.js",
  "Node.js",
  "AWS",
  "GCP",
  "Kubernetes",
  "PostgreSQL",
  "Redis",
  "Machine Learning",
  "GraphQL",
  "React Native",
] as const;

function ServiceRow({
  num,
  title,
  badge,
  desc,
  tags,
  metric,
  metricLabel,
  index,
}: (typeof SERVICES)[number] & { index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-right delay-${index + 1}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: "relative" }}
    >
      {/* Left teal accent bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "2px",
          background: "var(--accent)",
          transform: hovered ? "scaleY(1)" : "scaleY(0)",
          transformOrigin: "top",
          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      {/* Hover background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(61,221,170,0.055)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s ease",
          pointerEvents: "none",
        }}
      />

      <div className="services-row-inner">
        {/* Number */}
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(2.75rem, 5vw, 4rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            color: hovered ? "var(--accent)" : "rgba(61,221,170,0.32)",
            transition: "color 0.45s ease",
            paddingTop: "0.15rem",
          }}
        >
          {num}
        </div>

        {/* Title + desc + tags */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "0.6rem",
              flexWrap: "wrap",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.2rem, 2.2vw, 1.6rem)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: "var(--text-primary)",
                lineHeight: 1.1,
              }}
            >
              {title}
            </h3>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.55rem",
                letterSpacing: "0.18em",
                color: "var(--accent)",
                border: "0.5px solid rgba(61,221,170,0.45)",
                padding: "0.2rem 0.6rem",
                borderRadius: "100px",
                background: "rgba(61,221,170,0.10)",
                whiteSpace: "nowrap",
              }}
            >
              {badge}
            </span>
          </div>

          {/* Description — expands on hover */}
          <div
            style={{
              maxHeight: hovered ? "6rem" : "0",
              overflow: "hidden",
              opacity: hovered ? 1 : 0,
              transition:
                "max-height 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease",
              marginBottom: hovered ? "1rem" : 0,
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                lineHeight: 1.72,
                maxWidth: "520px",
              }}
            >
              {desc}
            </p>
          </div>

          {/* Tags — appear on hover */}
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              maxHeight: hovered ? "3rem" : "0",
              overflow: "hidden",
              opacity: hovered ? 1 : 0,
              transition:
                "max-height 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.35s ease 0.05s",
            }}
          >
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.58rem",
                  letterSpacing: "0.12em",
                  color: "var(--accent)",
                  border: "0.5px solid rgba(61,221,170,0.35)",
                  padding: "0.22rem 0.65rem",
                  borderRadius: "100px",
                  background: "rgba(61,221,170,0.08)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: metric + arrow */}
        <div
          className="services-row-metric"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "0.75rem",
            paddingTop: "0.1rem",
          }}
        >
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                color: hovered
                  ? "var(--text-primary)"
                  : "rgba(240,237,232,0.62)",
                transition: "color 0.4s ease",
                lineHeight: 1,
              }}
            >
              {metric}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.55rem",
                letterSpacing: "0.12em",
                color: "var(--text-muted)",
                marginTop: "0.2rem",
                whiteSpace: "nowrap",
              }}
            >
              {metricLabel}
            </div>
          </div>

          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              border: `0.5px solid ${hovered ? "rgba(61,221,170,0.6)" : "var(--hairline)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition:
                "border-color 0.3s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)",
              transform: hovered ? "rotate(45deg)" : "rotate(0deg)",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                color: hovered ? "var(--accent)" : "rgba(240,237,232,0.52)",
                fontSize: "0.95rem",
                transition: "color 0.3s ease",
                lineHeight: 1,
              }}
            >
              ↗
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const headerRef = useReveal<HTMLDivElement>();
  const capsRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="services"
      style={{
        position: "relative",
        zIndex: 10,
        width: "100%",
      }}
    >
      <div
        style={{ maxWidth: "1100px", margin: "0 auto", padding: "clamp(4rem, 8vw, 7rem) clamp(1.25rem, 5vw, 2.5rem)" }}
      >
        {/* Header — editorial full-width */}
        <div
          ref={headerRef}
          className="reveal-up"
          style={{ marginBottom: "4.5rem" }}
        >
          <div
            className="section-label"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.22em",
              color: "var(--text-muted)",
              marginBottom: "2rem",
            }}
          >
            WHAT WE DO
          </div>
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.6rem, 3.2vw, 2.75rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.22,
              maxWidth: "860px",
            }}
          >
            <span style={{ color: "var(--text-primary)" }}>
              We don&apos;t offer everything.
            </span>{" "}
            <span style={{ color: "rgba(240,237,232,0.38)", fontWeight: 400 }}>
              We do three things with obsessive precision — and we refuse to
              compromise on any of them.
            </span>
          </p>
        </div>

        {/* Service rows */}
        {SERVICES.map((s, i) => (
          <ServiceRow key={s.num} {...s} index={i} />
        ))}

        {/* Bottom border */}
        <div style={{ borderTop: "0.5px solid var(--hairline)" }} />

        {/* Capabilities */}
        <div
          ref={capsRef}
          className="reveal-up delay-2"
          style={{ marginTop: "3.5rem" }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.22em",
              color: "var(--text-muted)",
              marginBottom: "1.25rem",
            }}
          >
            STACK &amp; CAPABILITIES
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {CAPABILITIES.map((cap, i) => (
              <span
                key={cap}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.08em",
                  color: i % 5 === 0 ? "var(--accent)" : "var(--text-muted)",
                  border: "0.5px solid var(--hairline)",
                  padding: "0.3rem 0.85rem",
                  borderRadius: "100px",
                  transition: "color 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--accent)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(61,221,170,0.35)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    i % 5 === 0 ? "var(--accent)" : "var(--text-muted)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--hairline)";
                }}
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
