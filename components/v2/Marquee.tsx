"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from "framer-motion";
import { useRef } from "react";
import { LogoMark } from "../Brand";

// A band of the event's lines that drifts on its own and surges with the scroll: scrolling faster speeds it up,
// scrolling back reverses it, and the band leans into the motion. A thin line of the same words in binary runs underneath.

const WORDS = ["Road to Legacy 3.0", "Do you speak binary?", "Delegate registration open", "Four campuses, one community"];
const bin = (s: string) =>
  Array.from(s.replace(/[^A-Za-z0-9]/g, "").toUpperCase())
    .slice(0, 8)
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");

function Band({ base, children, className }: { base: number; children: React.ReactNode; className: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const skew = useTransform(vel, [-2000, 2000], [8, -8]);
  const dir = useRef(1);
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, dt) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    x.set(x.get() + dir.current * base * (dt / 1000) * (1 + Math.abs(f)));
  });

  return (
    <motion.div className={className} style={{ skewX: reduce ? 0 : skew }}>
      <motion.div className="mq-track" style={{ x: pos }}>
        {children}
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Marquee() {
  const words = (
    <>
      {WORDS.map((w, i) => (
        <span key={w} className={`mq-item${i % 2 ? " o" : ""}`}>
          {w}
          <LogoMark className="mq-mark" />
        </span>
      ))}
    </>
  );
  const bits = (
    <>
      {WORDS.map((w) => (
        <span key={w} className="mq-bin">
          {bin(w)}
        </span>
      ))}
    </>
  );
  return (
    <div className="mq" aria-hidden="true">
      <Band base={-2.2} className="mq-band a">
        {words}
      </Band>
      <Band base={1.4} className="mq-band b">
        {bits}
      </Band>
    </div>
  );
}
