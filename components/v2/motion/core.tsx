"use client";

import { motion, useInView, useReducedMotion, animate, type Variants } from "framer-motion";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// Shared motion vocabulary for /v2: one easing, one rhythm, so every piece moves like it belongs to the same film.
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** True once the loader has lifted (body.ready), so intro motion starts on a clean frame. */
export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const check = () => document.body.classList.contains("ready") && setReady(true);
    if (check()) return;
    const mo = new MutationObserver(() => check() && mo.disconnect());
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return ready;
}

const wordV: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: (i: number) => ({ y: "0%", rotate: 0, transition: { duration: 1, ease: EASE, delay: i } }),
};

/**
 * Words rising out of their own masks, one after another.
 * `show` drives it directly (hero); without it the line plays when scrolled into view.
 * `accent` words take the coral; `brush` words are underlined by a painted stroke that draws in after them.
 */
export function SplitWords({
  text,
  accent = [],
  show,
  delay = 0,
  stagger = 0.07,
  className,
}: {
  text: string;
  accent?: string[];
  show?: boolean;
  delay?: number;
  stagger?: number;
  className?: string;
}) {
  const words = text.split(" ");
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const on = show ?? inView;
  return (
    <span ref={ref} className={`sw${className ? ` ${className}` : ""}`}>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className={`sw-m${accent.includes(w) ? " acc" : ""}`}>
              <motion.span className="sw-w" variants={wordV} custom={delay + i * stagger} initial="hidden" animate={on ? "show" : "hidden"}>
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

/** Fades and lifts its children in once, when they scroll into view. */
export function Rise({
  children,
  delay = 0,
  y = 28,
  className,
  style,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "p" | "li" | "span";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

/** A number that counts up when it comes into view. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`) });
    return () => c.stop();
  }, [inView, to, suffix, reduce]);
  return (
    <span ref={ref}>
      {to}
      {suffix}
    </span>
  );
}

const BITS = "01";
/** Monospace text that resolves from random bits into its characters, left to right, once in view (or when `show`). */
export function Scramble({ text, show, delay = 0, className }: { text: string; show?: boolean; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const on = show ?? inView;
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || reduce) return;
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const dur = 500 + text.length * 30;
    const step = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      const done = Math.floor(p * text.length);
      let out = text.slice(0, done);
      for (let i = done; i < text.length; i++) out += text[i] === " " ? " " : BITS[(Math.random() * 2) | 0];
      el.textContent = out;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, text, delay, reduce]);
  return (
    <span ref={ref} className={className} style={{ opacity: on ? 1 : 0, transition: "opacity .3s" }}>
      {text}
    </span>
  );
}
