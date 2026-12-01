"use client";

import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Counter, EASE, Rise, Scramble, SplitWords } from "./motion/core";
import { RAYS } from "./rays";
import { FAQS, SESSIONS, WHATSAPP } from "@/lib/content";

const bin4 = (n: number) => n.toString(2).padStart(4, "0");

/* ---------------------------------------------------------------- section head */

export function Head({ n, label, title, accent, lead }: { n: number; label: string; title: string; accent?: string[]; lead?: ReactNode }) {
  return (
    <div className="hd">
      <div className="hd-k">
        <Scramble text={bin4(n)} className="hd-n" />
        <motion.i
          className="hd-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
        />
        <Rise as="span" y={8} delay={0.3}>
          {label}
        </Rise>
      </div>
      <div>
        <h2 className="h2 hd-t">
          <SplitWords text={title} accent={accent} />
        </h2>
        {lead && (
          <Rise as="p" className="lead hd-lead" delay={0.25}>
            {lead}
          </Rise>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- facts as bytes */

function ByteBars({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const bits = value.toString(2).padStart(8, "0");
  return (
    <span className="bb" ref={ref} aria-hidden="true">
      {Array.from(bits).map((b, i) => (
        <motion.i
          key={i}
          className={b === "1" ? "on" : undefined}
          initial={{ scaleY: 0.15 }}
          animate={inView ? { scaleY: b === "1" ? [0.15, 1.25, 1] : [0.15, 0.6, 0.32] } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.06 }}
        />
      ))}
      <em>{bits}</em>
    </span>
  );
}

export function Facts({ items }: { items: { n: number; label: string; suffix?: string }[] }) {
  return (
    <div className="fx">
      {items.map((f, i) => (
        <Rise key={f.label} className="fx-i" delay={i * 0.08}>
          <ByteBars value={f.n} />
          <b>
            <Counter to={f.n} suffix={f.suffix} />
          </b>
          <span>{f.label}</span>
        </Rise>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- mission: words light up with the scroll */

function Word({ w, i, n, p, acc }: { w: string; i: number; n: number; p: MotionValue<number>; acc: boolean }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.14, 1]);
  const y = useTransform(p, [i / n, (i + 1) / n], [6, 0]);
  return (
    <motion.span className={acc ? "acc" : undefined} style={{ opacity: o, y, display: "inline-block" }}>
      {w}&nbsp;
    </motion.span>
  );
}

export function ScrollWords({ text, accent }: { text: string; accent: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  const a0 = text.slice(0, text.indexOf(accent)).split(" ").length - 1;
  const a1 = a0 + accent.split(" ").length;
  return (
    <p className="sw-q" ref={ref}>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} acc={i >= a0 && i < a1} />
        ))}
      </span>
    </p>
  );
}

/* ---------------------------------------------------------------- sessions: a horizontal rail driven by vertical scroll */

export function SessionsRail() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [wide, setWide] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useSpring(useTransform(scrollYProgress, (p) => -p * dist), { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const zero = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const measure = () => {
      setWide(mq.matches && !reduce);
      const t = track.current;
      if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth + 48));
    };
    measure();
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  return (
    <div className={`sr-out${wide ? " pinned" : ""}`} ref={outer} style={wide ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className="sr-pin">
        <motion.div className="sr-track" ref={track} style={{ x: wide ? x : zero }}>
          {SESSIONS.map((s, i) => (
            <article key={s.title} className="sc spot">
              <div className="sc-top">
                <span className="sc-n">{(i + 1).toString(2).padStart(3, "0")}</span>
                <span className="sc-co">{s.company}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="sc-sp">
                {s.speakers.map((sp) => (
                  <li key={sp.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sp.photo} alt={sp.name} loading="lazy" width={56} height={56} />
                    <div>
                      <b>{sp.name}</b>
                      <span>{sp.role}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <article className="sc sc-next">
            <span className="sc-n">100</span>
            <h3>RTL 3.0 lineup</h3>
            <p>Announced soon on our official channels.</p>
            <Link href="/register" className="bt p">
              Register now
              <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </article>
        </motion.div>
        {wide && (
          <div className="sr-bar" aria-hidden="true">
            <motion.i style={{ scaleX: bar }} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- faq */

export function FaqV2() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="fq">
      {FAQS.map((f, i) => {
        const on = open === i;
        return (
          <Rise key={f.q} className={`fq-i${on ? " on" : ""}`} delay={i * 0.05} y={16}>
            <button type="button" aria-expanded={on} aria-controls={`fq-${i}`} onClick={() => setOpen(on ? null : i)}>
              <span className="fq-n">{(i + 1).toString(2).padStart(3, "0")}</span>
              <span className="fq-q">{f.q}</span>
              <motion.span className="fq-x" aria-hidden="true" animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.4, ease: EASE }}>
                <svg viewBox="0 0 16 16">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`fq-${i}`}
                  className="fq-a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <p>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Rise>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- register band */

function Magnetic({ children }: { children: ReactNode }) {
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.span
      className="mag"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

export function RegisterBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const sc = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);
  return (
    <motion.div
      className="band"
      ref={ref}
      initial={{ clipPath: "inset(12% 6% 12% 6% round 32px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      <motion.svg className="band-rays" viewBox="0 0 1000 700" style={{ rotate: rot, scale: sc }} aria-hidden="true">
        {RAYS.map((r, i) => (
          <path key={i} d={r.d} />
        ))}
      </motion.svg>
      <p className="band-k">
        <span className="live-dot" aria-hidden="true" />
        Delegate registration is open
      </p>
      <h2 className="band-t">
        <SplitWords text="Your road starts here" accent={["here"]} stagger={0.08} />
      </h2>
      <div className="cta">
        <Magnetic>
          <Link className="bt p" href="/register">
            Register now
            <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </Magnetic>
        <Magnetic>
          <a className="bt g" href={WHATSAPP} target="_blank" rel="noopener">
            Join the delegate group
          </a>
        </Magnetic>
      </div>
    </motion.div>
  );
}

/* ---------------------------------------------------------------- page-level */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div className="sp-bar" style={{ scaleX: x }} aria-hidden="true" />;
}
