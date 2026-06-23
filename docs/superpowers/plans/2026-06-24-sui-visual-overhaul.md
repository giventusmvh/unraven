# Sui.io Visual Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Unraven site from a dark editorial site with motion features into a visually dominant experience matching sui.io's approach — gradient text, prominent glows, center-aligned hero, bento grid services.

**Architecture:** Six targeted file edits, no new files. globals.css gets the `.grad-text` utility and body gradient first so all later components can use it. GlowLayer is rebuilt before Hero so the center-hero orb exists when the hero renders. Tasks are ordered by dependency.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, Framer Motion (existing), CSS custom properties.

## Global Constraints

- Brand tokens unchanged: `--bg: #0E0E0E` | `--accent: #5DCAA5` | `--text-primary: #F0EDE8` | `--text-muted: #666` | `--hairline: #1A1A1A`
- No new npm packages
- No content or copy changes
- No new sections
- Keep canvas ripple grid, Lenis smooth scroll, all existing motion layer
- TypeScript strict: `npx tsc --noEmit` must pass after every task
- Build must pass: `npm run build` must succeed after Task 6

---

## Task 1: globals.css — `.grad-text` utility + body gradient + label glow

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Produces: `.grad-text` CSS class (used by Tasks 2, 4, 5); updated `body` background; updated `.reveal-up` label behavior

- [ ] **Step 1: Add `.grad-text` utility after the `@keyframes marquee` block**

Open `app/globals.css`. After the `@keyframes marquee` block (line 51), add:

```css
/* Gradient text utility — applied to hero headline, stats numbers, contact heading */
.grad-text {
  background: linear-gradient(135deg, #F0EDE8 30%, #5DCAA5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

- [ ] **Step 2: Update `body` to include the page-level teal sky gradient**

Replace the existing `body` block:

```css
body {
  background-color: var(--bg);
  color: var(--text-primary);
  font-family: var(--font-heading);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
```

With:

```css
body {
  background-color: var(--bg);
  background-image: radial-gradient(ellipse 120% 60% at 50% -10%, rgba(93,202,165,0.06) 0%, transparent 55%);
  background-attachment: fixed;
  color: var(--text-primary);
  font-family: var(--font-heading);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
```

- [ ] **Step 3: Update section label styles — letter-spacing + glow**

The section label `text-shadow` and letter-spacing cannot be applied globally without a class. Add a new utility class `.section-label` after the `.grad-text` block:

```css
/* Section mono labels — ABOUT, WHAT WE DO, OUR WORK, GET IN TOUCH */
.section-label {
  letter-spacing: 0.25em;
  text-shadow: 0 0 12px rgba(93,202,165,0.4);
}
```

- [ ] **Step 4: Update the media query to handle bento grid on mobile**

Inside the `@media (max-width: 768px)` block, replace:

```css
  .services-cards {
    flex-direction: column !important;
  }
```

With:

```css
  .services-bento {
    grid-template-columns: 1fr !important;
  }
  /* Override inline gridColumn/gridRow so all cards stack on mobile.
     !important in stylesheet beats inline styles per CSS cascade. */
  .services-bento > * {
    grid-column: 1 !important;
    grid-row: auto !important;
  }
```

- [ ] **Step 5: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: zero errors (CSS changes don't affect TS).

- [ ] **Step 6: Commit**

```bash
git add app/globals.css
git commit -m "feat: add grad-text utility, body sky gradient, section-label glow"
```

---

## Task 2: GlowLayer — dominant orbs + center-hero anchor + mid-page fill

**Files:**
- Modify: `components/GlowLayer.tsx`

**Interfaces:**
- Consumes: nothing
- Produces: 4-orb layout with center-hero anchor at `rgba(93,202,165,0.18)`

- [ ] **Step 1: Replace `components/GlowLayer.tsx` entirely**

```tsx
export default function GlowLayer() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Center-hero anchor — stable, no animation, primary atmosphere */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw',
          height: '70vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.18) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Top-right orb — floats, increased from 0.07 to 0.14 */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-12%',
          width: '65vw',
          height: '65vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.14) 0%, transparent 68%)',
          borderRadius: '50%',
          animation: 'float 12s ease-in-out infinite',
        }}
      />
      {/* Bottom-left orb — increased from 0.04 to 0.09 */}
      <div
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-15%',
          width: '70vw',
          height: '70vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.09) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Mid-page orb — lower-left of viewport, ambient fill for Services */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '15%',
          width: '50vw',
          height: '50vw',
          background:
            'radial-gradient(circle, rgba(93,202,165,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
    </div>
  );
}
```

- [ ] **Step 2: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: zero errors.

- [ ] **Step 3: Verify visually**

Open `http://localhost:3000`. The hero should now have a visible, unmissable teal glow centered behind the headline. It should be clearly visible — not a hint, but a presence. The top-right and bottom-left orbs should also be noticeably stronger.

- [ ] **Step 4: Commit**

```bash
git add components/GlowLayer.tsx
git commit -m "feat: strengthen glow orbs, add center-hero anchor and mid-page fill"
```

---

## Task 3: Hero — center-aligned, gradient headline, remove logo + label

**Files:**
- Modify: `components/Hero.tsx`

**Interfaces:**
- Consumes: `.grad-text` from Task 1, `.word` / `.word.visible` CSS from globals.css
- Produces: centered hero section with gradient headline

- [ ] **Step 1: Replace `components/Hero.tsx` entirely**

```tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { useLenisContext } from '@/components/SmoothScroll';

const WORDS = ['Complexity.', 'Problems.', 'Systems.'] as const;
const TYPE_SPEED = 100;
const DELETE_SPEED = 60;
const PAUSE_MS = 1800;

const HEADLINE_WORDS = ['Unraveling'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.5 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function Hero() {
  const [displayed, setDisplayed] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [wordVisible, setWordVisible] = useState(false);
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
    if (deleting && displayed === '') {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % WORDS.length);
      return;
    }
    const speed = deleting ? DELETE_SPEED : TYPE_SPEED;
    const t = setTimeout(() => {
      setDisplayed(
        deleting
          ? target.slice(0, displayed.length - 1)
          : target.slice(0, displayed.length + 1)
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
    l.on('scroll', handler);
    return () => l.off('scroll', handler);
  }, [lenis]);

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(93,202,165,0.06), transparent 70%)`;
    }
  }

  function onMouseLeave() {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = 'transparent';
    }
  }

  return (
    <section
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 2.5rem',
        width: '100%',
        textAlign: 'center',
      }}
    >
      {/* Mouse spotlight overlay */}
      <div
        ref={spotlightRef}
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      {/* Parallax content wrapper */}
      <div ref={contentRef} style={{ willChange: 'transform', width: '100%' }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          {/* Word-by-word headline */}
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(4rem, 12vw, 10rem)',
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              marginBottom: '1rem',
            }}
          >
            {HEADLINE_WORDS.map((word, i) => (
              <span
                key={word}
                className={`word grad-text${wordVisible ? ' visible' : ''}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {word}
              </span>
            ))}
            <br />
            <span
              className="grad-text"
              style={{
                display: 'inline',
              }}
            >
              {displayed}
            </span>
            <span
              style={{
                display: 'inline-block',
                width: '3px',
                height: '0.82em',
                backgroundColor: 'var(--accent)',
                marginLeft: '4px',
                verticalAlign: 'middle',
                animation: 'blink 1s step-end infinite',
              }}
            />
          </h1>

          <motion.p
            variants={item}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
              maxWidth: '480px',
              lineHeight: 1.7,
              marginBottom: '2.5rem',
              margin: '0 auto 2.5rem',
            }}
          >
            We build{' '}
            <span style={{ color: 'var(--accent)' }}>precise</span>,{' '}
            scalable software for organizations that demand{' '}
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
              excellence
            </span>
            . No noise. No fluff. Just engineering that works.
          </motion.p>

          <motion.div
            variants={item}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <a
              href="#work"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 500,
                color: '#0E0E0E',
                backgroundColor: 'var(--accent)',
                borderRadius: '4px',
                padding: '0.625rem 1.5rem',
                textDecoration: 'none',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              See our work
            </a>
            <a
              href="mailto:hello@unraven.co"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                border: '0.5px solid #333',
                borderRadius: '4px',
                padding: '0.625rem 1.25rem',
                textDecoration: 'none',
                transition: 'color 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.borderColor = '#555';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.borderColor = '#333';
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
```

- [ ] **Step 2: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: zero errors.

- [ ] **Step 3: Verify visually**

Open `http://localhost:3000`. The hero should be fully centered. `"Unraveling"` should be roughly double its old size, with a white-to-teal gradient fill. The typewriter line should have the same gradient. The spotlight still tracks the mouse.

- [ ] **Step 4: Commit**

```bash
git add components/Hero.tsx
git commit -m "feat: center-align hero, gradient headline, remove floating logo"
```

---

## Task 4: Services — bento grid layout + featured card treatment

**Files:**
- Modify: `components/Services.tsx`

**Interfaces:**
- Consumes: `.section-label` from Task 1; `.reveal-scale`, `.delay-1`, `.delay-2`, `.delay-3` from globals.css; `.services-bento` media query from Task 1
- Produces: asymmetric 2×2 bento grid with featured Enterprise card

- [ ] **Step 1: Replace `components/Services.tsx` entirely**

```tsx
'use client';
import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

function FeaturedCard({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="reveal-scale delay-1"
      style={{ gridColumn: 1, gridRow: 1 }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          height: '100%',
          padding: '2.5rem',
          borderRadius: '8px',
          border: `1px solid ${hovered ? 'rgba(93,202,165,0.55)' : 'rgba(93,202,165,0.3)'}`,
          background: hovered ? 'rgba(93,202,165,0.07)' : 'rgba(93,202,165,0.03)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          cursor: 'default',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
          minHeight: '260px',
        }}
      >
        {/* Permanent top gradient line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(93,202,165,0.5), transparent)',
          }}
        />

        {/* Ghost watermark */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '1rem',
            right: '1.5rem',
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(5rem, 10vw, 8rem)',
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(93,202,165,0.08)',
            lineHeight: 1,
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          {num}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'var(--accent)',
          }}
        >
          {num}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.25,
            maxWidth: '320px',
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            lineHeight: 1.72,
            marginTop: 'auto',
            maxWidth: '380px',
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

function SideCard({
  num,
  title,
  desc,
  gridColumn,
  gridRow,
  delay,
}: {
  num: string;
  title: string;
  desc: string;
  gridColumn: number | string;
  gridRow: number | string;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-scale delay-${delay}`}
      style={{ gridColumn, gridRow }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          height: '100%',
          padding: '2rem',
          borderRadius: '8px',
          border: '0.5px solid',
          borderColor: hovered ? 'rgba(93,202,165,0.35)' : 'var(--hairline)',
          background: hovered ? 'rgba(93,202,165,0.04)' : 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          cursor: 'default',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: hovered
              ? 'linear-gradient(90deg, transparent, rgba(93,202,165,0.6), transparent)'
              : 'transparent',
            transition: 'background 0.3s ease',
          }}
        />

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'var(--accent)',
          }}
        >
          {num}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.05rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
            lineHeight: 1.72,
            marginTop: 'auto',
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

function WideCard({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="reveal-scale delay-3"
      style={{ gridColumn: '1 / -1', gridRow: 2 }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding: '2rem 2.5rem',
          borderRadius: '8px',
          border: '0.5px solid',
          borderColor: hovered ? 'rgba(93,202,165,0.35)' : 'var(--hairline)',
          background: hovered ? 'rgba(93,202,165,0.04)' : 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          cursor: 'default',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: hovered
              ? 'linear-gradient(90deg, transparent, rgba(93,202,165,0.6), transparent)'
              : 'transparent',
            transition: 'background 0.3s ease',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 0, flex: '0 0 auto' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              color: 'var(--accent)',
            }}
          >
            {num}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.05rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.3,
              maxWidth: '280px',
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            lineHeight: 1.72,
            flex: 1,
            minWidth: 0,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const labelRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="services"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '7rem 2.5rem',
        borderTop: '0.5px solid var(--hairline)',
        maxWidth: '1100px',
        margin: '0 auto',
        width: '100%',
      }}
    >
      <div
        ref={labelRef}
        className="reveal-up section-label"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          marginBottom: '3rem',
        }}
      >
        WHAT WE DO
      </div>

      <div
        className="services-bento"
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gridTemplateRows: 'auto auto',
          gap: '1.25rem',
        }}
      >
        <FeaturedCard
          num="01"
          title="Enterprise Software Development"
          desc="Robust, scalable systems architected for growth. From greenfield builds to legacy modernization, we handle the full engineering lifecycle."
        />
        <SideCard
          num="03"
          title="Technology & AI Consultation"
          desc="Strategic guidance on technology adoption and AI integration. We help organizations make decisions that compound over time."
          gridColumn={2}
          gridRow={1}
          delay={2}
        />
        <WideCard
          num="02"
          title="Web & Mobile Application Engineering"
          desc="Precision-crafted digital products across web and native mobile platforms. Built for performance, designed for humans."
        />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: zero errors.

- [ ] **Step 3: Verify visually**

Open `http://localhost:3000` and scroll to Services. You should see:
- Top row: large Enterprise card (left, 2/3 width) + AI Consultation card (right, 1/3 width)
- Bottom row: wide Web & Mobile card spanning full width
- Enterprise card has a permanent teal border (not just on hover) and a teal top line
- Ghost "01" watermark faintly visible bottom-right of the Enterprise card
- On mobile (resize to 768px): all three cards stack vertically

- [ ] **Step 4: Commit**

```bash
git add components/Services.tsx
git commit -m "feat: replace services with asymmetric bento grid, featured card treatment"
```

---

## Task 5: Stats — larger numbers + gradient fill

**Files:**
- Modify: `components/Stats.tsx`

**Interfaces:**
- Consumes: `.grad-text` from Task 1; `.section-label` from Task 1
- Produces: stats numbers at `clamp(3.5rem, 7vw, 6.5rem)` with gradient fill

- [ ] **Step 1: Update the number `<div>` inside `StatItem` — size, gradient class, suffix inside gradient**

Find this block in `components/Stats.tsx` (lines 53–66):

```tsx
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 700,
          letterSpacing: '-0.04em',
          color: 'var(--text-primary)',
          lineHeight: 1,
          marginBottom: '0.5rem',
        }}
      >
        {count}
        <span style={{ color: 'var(--accent)' }}>{suffix}</span>
      </div>
```

Replace with:

```tsx
      <div
        className="grad-text"
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
          fontWeight: 700,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          marginBottom: '0.5rem',
        }}
      >
        {count}{suffix}
      </div>
```

- [ ] **Step 2: Update the `<section>` padding from `4rem` to `6rem`**

Find in `components/Stats.tsx`:

```tsx
        padding: '4rem 2.5rem',
```

Replace with:

```tsx
        padding: '6rem 2.5rem',
```

- [ ] **Step 3: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: zero errors.

- [ ] **Step 4: Verify visually**

Scroll to the Stats section. Numbers should be noticeably larger (roughly 1.6× bigger). They should display the white-to-teal gradient fill. The counter animation still counts up from 0.

- [ ] **Step 5: Commit**

```bash
git add components/Stats.tsx
git commit -m "feat: increase stats number size, apply grad-text gradient fill"
```

---

## Task 6: Contact + section labels — gradient heading + label glow

**Files:**
- Modify: `components/Contact.tsx`
- Modify: `components/About.tsx`
- Modify: `components/Portfolio.tsx`

**Interfaces:**
- Consumes: `.grad-text` from Task 1, `.section-label` from Task 1, `.reveal-up` from globals.css

- [ ] **Step 1: Apply `.grad-text` to the Contact heading in `components/Contact.tsx`**

Find this `<h2>` block in `components/Contact.tsx`:

```tsx
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              lineHeight: 1.1,
            }}
          >
            Let&apos;s build
            <br />
            something.
          </h2>
```

Replace with:

```tsx
          <h2
            className="grad-text"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Let&apos;s build
            <br />
            something.
          </h2>
```

- [ ] **Step 2: Apply `.section-label` to the `GET IN TOUCH` label in `components/Contact.tsx`**

Find:

```tsx
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            GET IN TOUCH
          </div>
```

Replace with:

```tsx
          <div
            className="section-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            GET IN TOUCH
          </div>
```

- [ ] **Step 3: Apply `.section-label` to the `ABOUT` label in `components/About.tsx`**

Find in `components/About.tsx`:

```tsx
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              color: 'var(--accent)',
              marginBottom: '1.5rem',
            }}
          >
            ABOUT
          </div>
```

Replace with:

```tsx
          <div
            className="section-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--accent)',
              marginBottom: '1.5rem',
            }}
          >
            ABOUT
          </div>
```

- [ ] **Step 4: Apply `.section-label` to the `WHY US` label in `components/About.tsx`**

Find:

```tsx
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            WHY US
          </div>
```

Replace with:

```tsx
          <div
            className="section-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            WHY US
          </div>
```

- [ ] **Step 5: Apply `.section-label` to the `OUR WORK` label in `components/Portfolio.tsx`**

Find in `components/Portfolio.tsx`:

```tsx
      <div
        ref={labelRef}
        className="reveal-up"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          color: 'var(--text-muted)',
          marginBottom: '3rem',
        }}
      >
        OUR WORK
      </div>
```

Replace with:

```tsx
      <div
        ref={labelRef}
        className="reveal-up section-label"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          marginBottom: '3rem',
        }}
      >
        OUR WORK
      </div>
```

- [ ] **Step 6: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: zero errors.

- [ ] **Step 7: Production build**

```bash
npm run build
```

Expected: clean build, zero errors, static page generated.

- [ ] **Step 8: Visual QA checklist**

| Check | Expected |
|-------|----------|
| Hero centered | All content horizontally centered, no floating logo |
| Headline gradient | "Unraveling" shows white→teal gradient, typewriter line same |
| Center glow | Unmissable teal radial glow behind the headline |
| Background sky | Very faint teal blush at top of page fading to black |
| Stats numbers | ~1.6× larger, white→teal gradient fill, counts up on scroll |
| Services bento | Enterprise card top-left (large), AI top-right (narrow), Web & Mobile bottom (full-width) |
| Featured card | Permanent teal border + top line, ghost "01" watermark |
| Section labels | All mono labels have teal glow (text-shadow) |
| Contact heading | "Let's build something." shows gradient |
| Mobile (768px) | Bento stacks to single column, hero still readable |
| Ripple grid | Still works on click/mousemove |
| Lenis scroll | Smooth momentum scroll still active |

- [ ] **Step 9: Commit**

```bash
git add components/Contact.tsx components/About.tsx components/Portfolio.tsx
git commit -m "feat: apply grad-text to contact heading, section-label glow to all labels"
```
