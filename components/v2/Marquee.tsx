"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from "framer-motion";
import { LogoMark } from "../Brand";

// A band of the event's lines that drifts steadily at a calm pace, with a subtle damped boost during scroll.
// A thin line of the same words in binary runs underneath in the opposite direction.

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
  const vel = useSpring(useVelocity(scrollY), { damping: 60, stiffness: 260 });
  const boost = useTransform(vel, [-2000, 0, 2000], [0.4, 0, 0.4], { clamp: true });
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, dt) => {
    if (reduce) return;
    const step = Math.min(dt, 50) / 1000;
    x.set(x.get() + base * step * (1 + boost.get()));
  });

  return (
    <div className={className}>
      <motion.div className="mq-track" style={{ x: pos }}>
        {children}
        {children}
      </motion.div>
    </div>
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
      <Band base={-1.5} className="mq-band a">
        {words}
      </Band>
      <Band base={0.95} className="mq-band b">
        {bits}
      </Band>
    </div>
  );
}
