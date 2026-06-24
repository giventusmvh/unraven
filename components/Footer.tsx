"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
];

const CONTACT_LINKS = [
  { label: "hello@unraven.co", href: "mailto:hello@unraven.co" },
  { label: "Schedule a call", href: "#contact" },
  { label: "LinkedIn", href: "https://linkedin.com/company/unraven" },
];

function FooterLink({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false);
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "var(--font-heading)",
        fontSize: "0.875rem",
        color: hovered ? "var(--text-primary)" : "var(--text-muted)",
        textDecoration: "none",
        transition: "color 0.2s ease",
        display: "block",
        lineHeight: 1.8,
      }}
    >
      {label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 10,
        background: "black",
        padding: "4rem 2.5rem 2.5rem",
        width: "100%",
      }}
    >
      {/* Centered Wrapper Content */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto", // Centers the entire content block horizontally
          width: "100%",
        }}
      >
        {/* Main columns */}
        <div className="footer-grid">
          {/* Brand column */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
          >
            <Link
              href="/"
              style={{ display: "inline-flex", textDecoration: "none" }}
            >
              <Image
                src="/white text logo.png"
                alt="Unraven & Co."
                width={160}
                height={36}
                style={{ height: "28px", width: "auto" }}
              />
            </Link>
            <p
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.875rem",
                color: "var(--text-muted)",
                lineHeight: 1.7,
                maxWidth: "280px",
              }}
            >
              Precision-built software for organizations that demand clarity and
              performance.
            </p>
            <a
              href="mailto:hello@unraven.co"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "var(--accent)",
                textDecoration: "none",
                letterSpacing: "0.02em",
              }}
            >
              hello@unraven.co
            </a>
          </div>

          {/* Navigation column */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                color: "var(--text-muted)",
                marginBottom: "1.25rem",
              }}
            >
              NAVIGATION
            </div>
            {NAV_LINKS.map((link) => (
              <FooterLink key={link.label} {...link} />
            ))}
          </div>

          {/* Contact column */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                color: "var(--text-muted)",
                marginBottom: "1.25rem",
              }}
            >
              GET IN TOUCH
            </div>
            {CONTACT_LINKS.map((link) => (
              <FooterLink key={link.label} {...link} />
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "0.5px solid var(--hairline)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              color: "var(--text-muted)",
            }}
          >
            © 2026 Unraven &amp; Co. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              color: "rgba(240,237,232,0.42)",
              letterSpacing: "0.05em",
            }}
          >
            BUILT WITH PRECISION
          </span>
        </div>
      </div>
    </footer>
  );
}
