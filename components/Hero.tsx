"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import { useLenisContext } from "@/components/SmoothScroll";

const HEADLINE = "Unraveling Complexity";
const HEADLINE_WORDS = HEADLINE.split(" "); // ["Unraveling", "Complexity"]
const HEADLINE_CHARS = HEADLINE.split("");
// 0–1 fraction across word width. 0.5 = center clear (default).
const DEFAULT_FOCUS = 0.5;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.5 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

/** Blur (px) for a character at normalised position charPos given focusPos. */
function charBlur(charPos: number, focusPos: number): number {
  const dist = Math.abs(charPos - focusPos);
  return Math.pow(Math.min(dist * 2, 1), 1.6) * 6;
}

export default function Hero() {
  const [wordVisible, setWordVisible] = useState(false);
  const [focusPos, setFocusPos] = useState(DEFAULT_FOCUS);
  const [isMobile, setIsMobile] = useState(false);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const rafRef = useRef<number | null>(null);
  const pendingFocusRef = useRef<number>(DEFAULT_FOCUS);
  const lenis = useLenisContext();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Initial headline reveal
  useEffect(() => {
    const t = setTimeout(() => setWordVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  // Lenis parallax
  useEffect(() => {
    if (!lenis) return;
    const l: Lenis = lenis;
    const handler = (instance: Lenis) => {
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${instance.scroll * 0.2}px)`;
      }
    };
    l.on("scroll", handler);
    return () => l.off("scroll", handler);
  }, [lenis]);

  function onSectionMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(61,221,170,0.10), transparent 70%)`;
    }
  }

  function onSectionMouseLeave() {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "transparent";
    }
    setFocusPos(DEFAULT_FOCUS);
  }

  function onH1MouseMove(e: React.MouseEvent<HTMLHeadingElement>) {
    const el = headlineRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pendingFocusRef.current = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        setFocusPos(pendingFocusRef.current);
        rafRef.current = null;
      });
    }
  }

  function onH1MouseLeave() {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setFocusPos(DEFAULT_FOCUS);
  }

  return (
    <section
      onMouseMove={onSectionMouseMove}
      onMouseLeave={onSectionMouseLeave}
      style={{
        position: "relative",
        zIndex: 10,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 2.5rem",
        width: "100%",
        textAlign: "center",
      }}
    >
      {/* Fluid animated blobs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "clamp(250px, 35vw, 420px)",
          height: "clamp(250px, 35vw, 420px)",
          background:
            "radial-gradient(circle, rgba(61,221,170,0.12) 0%, transparent 70%)",
          top: "15%",
          left: "8%",
          animation: "morphBlob 11s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "clamp(200px, 28vw, 360px)",
          height: "clamp(200px, 28vw, 360px)",
          background:
            "radial-gradient(circle, rgba(61,221,170,0.09) 0%, transparent 70%)",
          bottom: "18%",
          right: "10%",
          animation: "morphBlob 14s ease-in-out infinite reverse",
          pointerEvents: "none",
        }}
      />

      {/* Mouse spotlight overlay */}
      <div
        ref={spotlightRef}
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* Parallax content wrapper */}
      <div ref={contentRef} style={{ willChange: "transform", width: "100%" }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Depth-of-field headline — one line */}
          <h1
            ref={headlineRef}
            onMouseMove={onH1MouseMove}
            onMouseLeave={onH1MouseLeave}
            className="hero-headline"
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.04em",
              marginBottom: "2.5rem",
              cursor: "default",
            }}
          >
            <span
              className={`word${wordVisible ? " visible" : ""}`}
              style={{ display: "block", textAlign: "center" }}
            >
              {HEADLINE_WORDS.map((word, wi) => {
                const wordStart = wi === 0 ? 0 : HEADLINE_WORDS[0].length + 1;
                return (
                  <span key={wi} className="headline-word">
                    {word.split("").map((char, ci) => {
                      const globalIndex = wordStart + ci;
                      const charPos = globalIndex / (HEADLINE_CHARS.length - 1);
                      const blur = isMobile ? 0 : charBlur(charPos, focusPos);
                      return (
                        <span
                          key={ci}
                          className="grad-text"
                          style={{
                            display: "inline",
                            filter:
                              blur > 0
                                ? `blur(${blur.toFixed(2)}px)`
                                : undefined,
                            transition:
                              "filter 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                    {wi < HEADLINE_WORDS.length - 1 && (
                      <span style={{ display: "inline" }}>&nbsp;</span>
                    )}
                  </span>
                );
              })}
            </span>
          </h1>

          <motion.p
            variants={item}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "1.05rem",
              color: "var(--text-muted)",
              maxWidth: "480px",
              lineHeight: 1.7,
              margin: "0 auto 2.5rem",
            }}
          >
            We build <span style={{ color: "var(--accent)" }}>precise</span>,{" "}
            scalable software for organizations that demand{" "}
            <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
              excellence
            </span>
            . No noise. No fluff. Just engineering that works.
          </motion.p>

          <motion.div
            variants={item}
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <a
              href="#work"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "#121212",
                backgroundColor: "var(--accent)",
                borderRadius: "4px",
                padding: "0.625rem 1.5rem",
                textDecoration: "none",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              See our work
            </a>
            <a
              href="mailto:hello@unraven.co"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                color: "var(--text-muted)",
                border: "0.5px solid rgba(61,221,170,0.28)",
                borderRadius: "4px",
                padding: "0.625rem 1.25rem",
                textDecoration: "none",
                transition: "color 0.2s ease, border-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-primary)";
                e.currentTarget.style.borderColor = "rgba(61,221,170,0.55)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.borderColor = "rgba(61,221,170,0.28)";
              }}
            >
              hello@unraven.co →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
