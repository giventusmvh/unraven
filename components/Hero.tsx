"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import { useLenisContext } from "@/components/SmoothScroll";

const WORDS = ["Complexity.", "Problems.", "Systems."] as const;
const TYPE_SPEED = 100;
const DELETE_SPEED = 60;
const PAUSE_MS = 1800;

const HEADLINE_WORDS = ["Unraveling"];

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

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [wordVisible, setWordVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lenis = useLenisContext();

  // Typewriter loop
  useEffect(() => {
    const target = WORDS[wordIdx];
    if (!deleting && displayed === target) {
      const t = setTimeout(() => setDeleting(true), PAUSE_MS);
      return () => clearTimeout(t);
    }
    if (deleting && displayed === "") {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % WORDS.length);
      return;
    }
    const speed = deleting ? DELETE_SPEED : TYPE_SPEED;
    const t = setTimeout(() => {
      setDisplayed(
        deleting
          ? target.slice(0, displayed.length - 1)
          : target.slice(0, displayed.length + 1),
      );
    }, speed);
    return () => clearTimeout(t);
  }, [displayed, deleting, wordIdx]);

  // Word-by-word headline reveal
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

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(93,202,165,0.06), transparent 70%)`;
    }
  }

  function onMouseLeave() {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "transparent";
    }
    setFocused(false);
  }

  return (
    <section
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={() => setFocused(true)}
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
          position: 'absolute',
          width: 'clamp(250px, 35vw, 420px)',
          height: 'clamp(250px, 35vw, 420px)',
          background: 'radial-gradient(circle, rgba(93,202,165,0.06) 0%, transparent 70%)',
          top: '15%',
          left: '8%',
          animation: 'morphBlob 11s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 'clamp(200px, 28vw, 360px)',
          height: 'clamp(200px, 28vw, 360px)',
          background: 'radial-gradient(circle, rgba(93,202,165,0.04) 0%, transparent 70%)',
          bottom: '18%',
          right: '10%',
          animation: 'morphBlob 14s ease-in-out infinite reverse',
          pointerEvents: 'none',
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
          {/* Word-by-word headline */}
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(4rem, 12vw, 10rem)",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              marginBottom: "5rem",
            }}
          >
            {HEADLINE_WORDS.map((word, i) => (
              <span
                key={word}
                className={`word grad-text${wordVisible ? " visible" : ""}`}
                style={{
                  transitionDelay: `${i * 80}ms`,
                  filter: focused ? 'blur(0)' : 'blur(5px)',
                  transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {word}
              </span>
            ))}
            <br />
            <span
              className="grad-text"
              style={{
                display: 'inline',
                filter: focused ? 'blur(0)' : 'blur(4px)',
                transition: 'filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {displayed}
            </span>
            <span
              style={{
                display: "inline-block",
                width: "3px",
                height: "0.82em",
                backgroundColor: "var(--accent)",
                marginLeft: "4px",
                verticalAlign: "middle",
                animation: "blink 1s step-end infinite",
              }}
            />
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
                color: "#0E0E0E",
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
                border: "0.5px solid #333",
                borderRadius: "4px",
                padding: "0.625rem 1.25rem",
                textDecoration: "none",
                transition: "color 0.2s ease, border-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-primary)";
                e.currentTarget.style.borderColor = "#555";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.borderColor = "#333";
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
