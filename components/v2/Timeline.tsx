"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "../Brand";
import { EASE } from "./motion/core";
import { RAYS } from "./rays";
import { ROADMAP } from "@/lib/content";

// "The road ahead" as an actual road. The section pins while you scroll and the RTL mark drives along a winding road,
// leaving a coral trail. Each phase it passes unfolds beside the road; it parks at the current phase ("You are here"),
// and the dashed road beyond leads to the summit, where the sunburst rises once you've seen how far there is to go.

const STATE = { closed: "Closed", next: "Open now", upcoming: "Upcoming", summit: "The summit" } as const;

type Layout = { w: number; h: number; d: string; stops: number[] };
const WIDE: Layout = {
  w: 1200,
  h: 600,
  d: "M -40 520 C 160 520 220 300 380 300 S 600 470 780 420 S 1000 180 1120 150",
  stops: [0.2, 0.55, 1],
};
const TALL: Layout = {
  w: 400,
  h: 780,
  d: "M 200 -10 C 200 40 76 50 76 110 C 76 220 326 250 326 385 C 326 515 86 540 86 655 C 86 715 110 745 120 775",
  stops: [0.13, 0.5, 0.85],
};

type Pt = { x: number; y: number };

export default function Timeline() {
  const outer = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);
  const [L, setL] = useState<Layout>(WIDE);
  const [pts, setPts] = useState<Pt[]>([]);
  const [len, setLen] = useState(0);
  const now = Math.max(0, ROADMAP.findIndex((s) => s.status === "next"));
  const nowF = L.stops[now];

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  // drive to the current phase over the first two thirds of the pin, then hold there
  const m = useSpring(useTransform(scrollYProgress, [0.05, 0.62], [0, nowF], { clamp: true }), { stiffness: 70, damping: 20 });
  const summit = useTransform(scrollYProgress, [0.68, 0.9], [0, 1], { clamp: true });
  const [reached, setReached] = useState(-1);
  const [showSummit, setShowSummit] = useState(false);
  const car = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const pick = () => setL(mq.matches ? TALL : WIDE);
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  useEffect(() => {
    const p = road.current;
    if (!p) return;
    const total = p.getTotalLength();
    setLen(total);
    setPts(L.stops.map((f) => p.getPointAtLength(total * f)));
  }, [L]);

  const place = (v: number) => {
    const p = road.current;
    const el = car.current;
    if (!p || !el || !len) return;
    const a = p.getPointAtLength(len * v);
    el.style.left = `${(a.x / L.w) * 100}%`;
    el.style.top = `${(a.y / L.h) * 100}%`;
  };
  useEffect(() => place(m.get()));
  useMotionValueEvent(m, "change", (v) => {
    place(v);
    let r = -1;
    L.stops.forEach((f, i) => v >= f - 0.015 && (r = i));
    setReached(r);
  });
  useMotionValueEvent(summit, "change", (v) => setShowSummit(v > 0.3));

  const end = pts[pts.length - 1];

  return (
    <div className="trip" ref={outer}>
      <div className="trip-pin">
        <div className="trip-map" style={{ aspectRatio: `${L.w} / ${L.h}` }}>
          <svg viewBox={`0 0 ${L.w} ${L.h}`} aria-hidden="true">
            <defs>
              <radialGradient id="t-glow">
                <stop offset="0" stopColor="#fc6444" stopOpacity=".5" />
                <stop offset="1" stopColor="#fc6444" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* the summit: the sunburst rising at the end of the road */}
            {end && (
              <g transform={`translate(${end.x} ${end.y}) scale(${L === WIDE ? 0.2 : 0.14}) translate(-500 -640)`}>
                <motion.circle cx={500} cy={640} r={520} fill="url(#t-glow)" style={{ opacity: summit }} />
                {RAYS.map((r, i) => (
                  <motion.path
                    key={i}
                    d={r.d}
                    fill="#fc6444"
                    style={{ transformOrigin: "500px 640px", transformBox: "view-box" }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={showSummit ? { scale: 1, opacity: 1 } : { scale: 0.3, opacity: 0.25 }}
                    transition={{ type: "spring", stiffness: 80, damping: 14, delay: showSummit ? r.order * 0.05 : 0 }}
                  />
                ))}
              </g>
            )}
            {/* asphalt, its edge lines, the road ahead and the trail behind */}
            <path d={L.d} className="t-edge" />
            <path d={L.d} className="t-asphalt" />
            <path ref={road} d={L.d} className="t-ahead" />
            <motion.path d={L.d} className="t-trail" style={{ pathLength: m }} />
          </svg>

          {pts.map((p, i) => {
            const s = ROADMAP[i];
            const isSummit = i === ROADMAP.length - 1;
            const on = isSummit ? showSummit : reached >= i;
            const below = L === WIDE ? p.y < L.h * 0.5 : false;
            const side = L === WIDE ? (below ? "below" : "above") : p.x < L.w / 2 ? "right" : "left";
            return (
              <div key={s.title} className={`stop2 ${side} ${s.status}${on ? " on" : ""}`} style={{ left: `${(p.x / L.w) * 100}%`, top: `${(p.y / L.h) * 100}%` }}>
                <span className="stop2-dot" aria-hidden="true" />
                <motion.div
                  className="stop2-card"
                  initial={false}
                  animate={on ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : { opacity: 0.18, y: side === "above" ? 12 : -12, scale: 0.96, filter: "blur(2px)" }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <p className="stop2-n">Phase {(i + 1).toString(2).padStart(4, "0")}</p>
                  <h3>{s.title}</h3>
                  <p className="stop2-t">{s.text}</p>
                  {s.status === "next" ? (
                    <Link href="/register" className="road-cta">
                      Register now <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span className="stop2-s">{STATE[s.status]}</span>
                  )}
                </motion.div>
              </div>
            );
          })}

          <div className="car" ref={car} aria-hidden="true">
            <span className="car-ring" />
            <LogoMark />
            <AnimatePresence>
              {reached === now && (
                <motion.span
                  className="car-tag"
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  You are here
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="trip-foot">Dates will be announced on our official channels</p>
      </div>
    </div>
  );
}
