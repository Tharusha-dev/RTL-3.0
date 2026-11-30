"use client";

import { useEffect, useRef, useState } from "react";
import { MarkContent } from "./Brand";
import { FLYERS } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/fx";

// Hero moment, after the RTL speaker flyers: three speaker cards with painted coral and blue strokes
// that draw in and keep "boiling" like a hand-made print. The centre card cycles through the RTL 2.0 speakers.

const CYCLE = 3600;

// Two brush paths per card, varied by index so no two cards share a stroke.
function strokes(i: number) {
  const k = (i * 37) % 23;
  return [
    `M ${-20 + k} ${430 - k} C ${70 + k} ${260} ${220 - k} ${380 + k} ${180} ${230} S ${300 + k} ${40} ${360} ${120 + k}`,
    `M ${340 - k} ${470} C ${250} ${360 - k} ${380} ${300} ${290 + k} ${200} S ${150} ${120 - k} ${60 + k} ${-20}`,
  ];
}

export default function HeroFlyers() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seed, setSeed] = useState(2);
  const hover = useRef(false);
  const n = FLYERS.length;

  // cycle the centre card
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setInterval(() => {
      if (!hover.current) setI((x) => (x + 1) % n);
    }, CYCLE);
    return () => clearInterval(t);
  }, [paused, n]);

  // the "boil": swap the noise seed a few times a second so the strokes shimmer like print
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setInterval(() => setSeed((s) => (s % 3) + 1), 160);
    return () => clearInterval(t);
  }, [paused]);

  const pos = (k: number) => {
    const d = (k - i + n) % n;
    if (d === 0) return "c";
    if (d === 1) return "r";
    if (d === n - 1) return "l";
    return d < n / 2 ? "hr" : "hl";
  };

  return (
    <div className="flyers" onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          {/* rough brush edge: noise displaces the stroke outline; the seed changes for the boil */}
          <filter id="brush" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="2" seed={seed} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          {/* dithered texture inside the strokes, like the halftone on the flyers */}
          <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#fff" />
            <circle cx="3" cy="3" r="1.3" fill="#000" />
          </pattern>
          <mask id="dither" maskContentUnits="userSpaceOnUse">
            <rect x="-50" y="-50" width="500" height="600" fill="url(#dots)" />
          </mask>
        </defs>
      </svg>

      <div className="flyer-stack" aria-live="off">
        {FLYERS.map((f, k) => {
          const p = pos(k);
          const [a, b] = strokes(k);
          return (
            <article key={f.name} className={`flyer f-${p}`} aria-hidden={p !== "c"} style={{ "--k": k } as React.CSSProperties}>
              <svg className="fl-strokes back" viewBox="0 0 360 450" preserveAspectRatio="none" aria-hidden="true">
                <g filter="url(#brush)">
                  <path d={a} className="st coral" pathLength={1} />
                  <path d={b} className="st blue" pathLength={1} mask="url(#dither)" />
                </g>
              </svg>
              <header className="fl-top">
                <span className="fl-brand">
                  <svg viewBox="0 0 100 70" aria-hidden="true">
                    <MarkContent noLabel />
                  </svg>
                  Road to Legacy
                </span>
                <span>RTL 2.0</span>
              </header>
              <span className="fl-chip">Speaker</span>
              <h3 className="fl-name">{f.name}</h3>
              <p className="fl-role">{f.role}</p>
              <figure className="fl-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.photo} alt={p === "c" ? `${f.name}, ${f.role}` : ""} />
              </figure>
              <svg className="fl-strokes front" viewBox="0 0 360 450" preserveAspectRatio="none" aria-hidden="true">
                <g filter="url(#brush)">
                  <path d={`M 250 470 C 300 400 230 360 330 300`} className="st coral thin" pathLength={1} mask="url(#dither)" />
                </g>
              </svg>
            </article>
          );
        })}
      </div>

      <button type="button" className="fl-pause" onClick={() => setPaused((x) => !x)} aria-label={paused ? "Play speaker cards" : "Pause speaker cards"} aria-pressed={paused}>
        {paused ? (
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 3.5v9l7-4.5z" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" />
          </svg>
        )}
      </button>
    </div>
  );
}
