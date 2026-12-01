"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { EASE, Scramble, SplitWords, useReady } from "./motion/core";
import { WHATSAPP } from "@/lib/content";

// A typographic hero over the binary field: the name set huge across the full width, in two lines.
// The words rise out of their masks once the loader lifts; scrolling away pulls the two lines apart sideways.

export default function Hero() {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const show = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section id="hero" className="hx" data-t="Home" ref={ref}>
      <motion.div className="hx-in" style={{ opacity: fade }}>
        <motion.div className="hx-eyebrow" {...show(0.05)}>
          <span className="pill">
            <span className="live-dot" aria-hidden="true" />
            Delegate registration open
          </span>
          <span className="hx-org">Organised by the IEEE Student Branch of USJ</span>
        </motion.div>

        <h1 className="hx-title">
          <span className="sr">Road to Legacy 3.0</span>
          <motion.span className="hx-l1" style={{ x: x1 }} aria-hidden="true">
            <SplitWords text="Road to" show={ready} delay={0.1} stagger={0.09} />
          </motion.span>
          <motion.span className="hx-l2" style={{ x: x2 }} aria-hidden="true">
            <SplitWords text="Legacy 3.0" accent={["3.0"]} show={ready} delay={0.26} stagger={0.12} />
          </motion.span>
        </h1>

        <motion.div className="hx-side" style={{ y: lift }}>
          <motion.p className="hx-tag" {...show(0.6)}>
            <span className="hx-tag-p" aria-hidden="true">
              &gt;_
            </span>
            <Scramble text="Do you speak binary?" show={ready} delay={0.7} />
          </motion.p>
          <motion.p className="lead hx-sub" {...show(0.7)}>
            A career guidance and knowledge-sharing event that helps undergraduates explore career paths and prepare for their future in the IT industry
          </motion.p>
        </motion.div>

        <motion.div className="hx-foot" {...show(0.85)}>
          <div className="cta">
            <Link className="bt p" href="/register">
              Register now
              <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
            <a className="bt g" href={WHATSAPP} target="_blank" rel="noopener">
              Join the delegate group
              <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          <dl className="hx-meta">
            <div>
              <dt>Organizing committee</dt>
              <dd>Applications closed</dd>
            </div>
            <div>
              <dt>Delegate registration</dt>
              <dd>Open now</dd>
            </div>
            <div>
              <dt>In collaboration with</dt>
              <dd>AIESEC UoM, ACM UCSC and IEEE SB UoK</dd>
            </div>
          </dl>
        </motion.div>
      </motion.div>
    </section>
  );
}
