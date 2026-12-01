"use client";

import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE, SplitWords } from "./motion/core";
import { CHAPTERS, HERO_PHOTO } from "@/lib/content";

// "Moments from past editions" as a flight down a corridor of photographs.
// The section pins; scrolling moves the camera forward through 3D space. The title hangs at the entrance and you fly
// through it, then each photo drifts out of the dark, comes into focus beside you and slides past. The caption follows
// whichever photo is in focus. The corridor's edges converge on a warm glow at the vanishing point, like the hero's road.

const REEL = [
  { ...CHAPTERS[0], tag: "Road to Legacy" },
  { title: "Opening the day", text: "A guest speech to open Road to Legacy 1.0, in front of the full hall.", photo: HERO_PHOTO, href: "http://facebook.com/ITlegacySL", tag: "RTL 1.0" },
  { ...CHAPTERS[1], tag: "RTL 1.0" },
  { ...CHAPTERS[2], tag: "RTL 2.0" },
];

const GAP = 1500; // depth between photos
const LEAD = 2500; // depth of the first photo behind the title: it starts small and far away
const SPOTS = [
  { x: -24, y: -4, r: -3 },
  { x: 22, y: 6, r: 2.5 },
  { x: -20, y: 8, r: 2 },
  { x: 23, y: -6, r: -2.5 },
];

function Frame({ i, cam, wide, children }: { i: number; cam: MotionValue<number>; wide: boolean; children: React.ReactNode }) {
  const spot = SPOTS[i % SPOTS.length];
  const z = useTransform(cam, (c) => -(LEAD + i * GAP) + c);
  // on narrow screens photos sit nearer the centre line, so they fade out earlier as they pass
  const opacity = useTransform(z, (v) => {
    const fadeIn = Math.min(1, Math.max(0, (v + 4400) / 2100));
    const [a, b] = wide ? [150, 650] : [-150, 300];
    const fadeOut = 1 - Math.min(1, Math.max(0, (v - a) / (b - a)));
    return Math.min(fadeIn, fadeOut);
  });
  const transform = useTransform(
    z,
    (v) => `translate(-50%,-50%) translate3d(${wide ? spot.x : spot.x * 0.7}vw, ${spot.y}vh, ${Math.min(v, 700)}px) rotate(${spot.r}deg)`
  );
  const dim = useTransform(z, [-3000, -900, 0], [0.7, 0.15, 0]);
  return (
    <motion.figure className="tn-ph" style={{ transform, opacity }}>
      {children}
      <motion.span className="tn-dim" style={{ opacity: dim }} />
    </motion.figure>
  );
}

export default function MemoryTunnel() {
  const reduce = useReducedMotion();
  const outer = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(true);
  const [active, setActive] = useState(-1);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const depth = LEAD + (REEL.length - 1) * GAP + 1100;
  const cam = useSpring(useTransform(scrollYProgress, [0, 0.92], [0, depth], { clamp: true }), { stiffness: 90, damping: 26, mass: 0.6 });

  // the title at the entrance: you fly through it
  const titleZ = useTransform(cam, (c) => Math.min(c, 800));
  const titleT = useTransform(titleZ, (z) => `translate3d(0,0,${z}px)`);
  const titleO = useTransform(cam, [0, 500, 800], [1, 0.6, 0]);
  const endO = useTransform(scrollYProgress, [0.86, 0.96], [0, 1]);
  const endY = useTransform(scrollYProgress, [0.86, 0.96], [30, 0]);
  const endP = useTransform(endO, (o) => (o > 0.5 ? "auto" : "none"));
  const glow = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  // the camera leans a little towards the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(px, { stiffness: 50, damping: 18 });
  const rotX = useSpring(py, { stiffness: 50, damping: 18 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 861px)");
    const pick = () => setWide(mq.matches);
    pick();
    mq.addEventListener("change", pick);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set((e.clientX / window.innerWidth - 0.5) * 6);
      py.set(-(e.clientY / window.innerHeight - 0.5) * 4);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      mq.removeEventListener("change", pick);
      window.removeEventListener("pointermove", onMove);
    };
  }, [px, py]);

  // the photo in focus is the nearest one that hasn't passed yet
  useMotionValueEvent(cam, "change", (c) => {
    let a = -1;
    REEL.forEach((_, i) => {
      const z = -(LEAD + i * GAP) + c;
      if (z > -1400 && z < 500) a = i;
    });
    setActive(a);
  });

  if (reduce) {
    return (
      <div className="tn-grid">
        {REEL.map((r) => (
          <figure key={r.title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.photo.src} alt={r.photo.alt} loading="lazy" />
            <figcaption>
              <b>{r.title}</b> {r.text}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  const cur = active >= 0 ? REEL[active] : null;

  return (
    <div className="tn" ref={outer} style={{ height: `${REEL.length * 85 + 140}vh` }}>
      <div className="tn-pin">
        <svg className="tn-hall" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 L50 50 M100 0 L50 50 M0 100 L50 50 M100 100 L50 50" />
          <path d="M20 20 H80 V80 H20 Z M35 35 H65 V65 H35 Z M44 44 H56 V56 H44 Z" />
        </svg>
        <motion.span className="tn-glow" style={{ opacity: glow }} aria-hidden="true" />

        <motion.div className="tn-scene" style={{ rotateX: rotX, rotateY: rotY }}>
          <motion.div className="tn-title" style={{ transform: titleT, opacity: titleO }}>
            <p className="tn-k">
              <span>0110</span> Our memories
            </p>
            <h2 className="h2 tn-h">
              <SplitWords text="Moments from past editions" accent={["past"]} />
            </h2>
            <p className="tn-hint">Scroll to walk through</p>
          </motion.div>

          {REEL.map((r, i) => (
            <Frame key={r.title} i={i} cam={cam} wide={wide}>
              <a href={r.href} target="_blank" rel="noopener" tabIndex={-1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.photo.src} alt={r.photo.alt} loading="lazy" />
              </a>
            </Frame>
          ))}
        </motion.div>

        <div className="tn-cap" aria-live="polite">
          <AnimatePresence mode="wait">
            {cur && (
              <motion.div
                key={cur.title}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <p className="tn-tag">
                  <span>{String(active + 1).padStart(2, "0")}</span>
                  <i />
                  {cur.tag}
                </p>
                <h3>{cur.title}</h3>
                <p>{cur.text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="tn-count" aria-hidden="true">
          {REEL.map((_, i) => (
            <i key={i} className={i === active ? "on" : i < active ? "past" : undefined} />
          ))}
        </div>

        <motion.div className="tn-end" style={{ opacity: endO, y: endY, pointerEvents: endP }}>
          <p>Relive the moments from our journey together</p>
          <a className="bt g" href="http://facebook.com/ITlegacySL" target="_blank" rel="noopener">
            See more photos on Facebook
            <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
