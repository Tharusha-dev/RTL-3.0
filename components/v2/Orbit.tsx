"use client";

import { AnimatePresence, animate, motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { LogoMark } from "../Brand";
import { EASE } from "./motion/core";
import { CAMPUSES } from "@/lib/content";

// Four campuses in orbit around the RTL mark. The ring turns slowly on its own; the campus at the front of the ring
// comes forward (larger, filled, in front of the mark) and its details show alongside. Pick a campus to bring it round.

const RX = 44; // % of the stage width
const RY = 30; // % of the stage height
const SPEED = 0.008; // degrees per ms
const ACCENT = ["var(--blue)", "var(--coral)", "var(--paper)", "var(--blue)"];
const FRONT = 90; // angle at the front of the ring (bottom of the ellipse)

function Node({ i, ang, active, onPick }: { i: number; ang: MotionValue<number>; active: boolean; onPick: () => void }) {
  const c = CAMPUSES[i];
  const t = useTransform(ang, (a) => ((a + i * 90) * Math.PI) / 180);
  const depth = useTransform(t, (r) => (Math.sin(r) + 1) / 2);
  const left = useTransform(t, (r) => `${50 + Math.cos(r) * RX}%`);
  const top = useTransform(t, (r) => `${50 + Math.sin(r) * RY}%`);
  const scale = useTransform(depth, (d) => 0.5 + 0.62 * d);
  const opacity = useTransform(depth, (d) => 0.28 + 0.72 * d);
  const zIndex = useTransform(depth, (d) => (d > 0.5 ? 4 : 1));
  return (
    <motion.button
      type="button"
      className={`orb-n${active ? " on" : ""}`}
      style={{ left, top, x: "-50%", y: "-50%", scale, opacity, zIndex, "--acc": ACCENT[i] } as never}
      onClick={onPick}
      aria-pressed={active}
      aria-label={`${c.committee}, ${c.name}`}
    >
      <span className="orb-code">{c.code}</span>
    </motion.button>
  );
}

export default function Orbit() {
  const reduce = useReducedMotion();
  const ang = useMotionValue(FRONT);
  const hold = useRef(0);
  const [active, setActive] = useState(0);

  useAnimationFrame((t, dt) => {
    if (reduce || t < hold.current) return;
    ang.set(ang.get() + dt * SPEED);
  });

  useMotionValueEvent(ang, "change", (a) => {
    let best = 0,
      bestS = -2;
    CAMPUSES.forEach((_, i) => {
      const s = Math.sin(((a + i * 90) * Math.PI) / 180);
      if (s > bestS) {
        bestS = s;
        best = i;
      }
    });
    setActive((p) => (p === best ? p : best));
  });

  const pick = (i: number) => {
    // turn the shortest way round so campus i sits at the front, then pause the drift for a while
    const cur = ang.get();
    let target = FRONT - i * 90;
    target += Math.round((cur - target) / 360) * 360;
    hold.current = performance.now() + 7000;
    animate(ang, target, { duration: reduce ? 0 : 1.1, ease: EASE });
  };

  const c = CAMPUSES[active];

  return (
    <div className="orb">
      <div className="orb-stage">
        <svg className="orb-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="50" cy="50" rx={RX} ry={RY} />
          <ellipse cx="50" cy="50" rx={RX * 0.62} ry={RY * 0.62} className="d" />
        </svg>
        <div className="orb-core" aria-hidden="true">
          <span className="orb-glow" />
          <LogoMark />
        </div>
        {CAMPUSES.map((_, i) => (
          <Node key={i} i={i} ang={ang} active={i === active} onPick={() => pick(i)} />
        ))}
      </div>

      <div className="orb-info" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={c.code}
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <p className="orb-role" style={{ color: ACCENT[active] === "var(--paper)" ? "var(--coral)" : ACCENT[active] }}>
              {c.role}
            </p>
            <h3>{c.committee}</h3>
            <p className="orb-uni">{c.name}</p>
          </motion.div>
        </AnimatePresence>
        <ul className="orb-list">
          {CAMPUSES.map((x, i) => (
            <li key={x.code}>
              <button type="button" className={i === active ? "on" : undefined} onClick={() => pick(i)}>
                <span>{x.code}</span>
                {x.committee}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
