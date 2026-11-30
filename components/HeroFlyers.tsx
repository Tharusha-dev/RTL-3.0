"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MarkContent } from "./Brand";
import { FLYERS } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/fx";

// Hero moment, after the RTL speaker flyers: three speaker cards with painted coral and blue strokes.
// The centre card cycles through the RTL 2.0 speakers.
//
// Performance: the rough brush edge is an SVG noise filter, which is expensive to recompute live.
// Each card's strokes are therefore baked into small standalone SVG images, one per noise seed.
// The browser rasterises each image once; the "boil" only flips which seed's frame is visible
// (a data attribute on the container, no React re-render), and only while the hero is on screen.
// The images stay vector, so they remain sharp at every card size.

const CYCLE = 3600;
const BOIL = 160;
const SEEDS = [1, 2, 3];

// Two brush paths per card, varied by index so no two cards share a stroke.
function strokes(i: number) {
  const k = (i * 37) % 23;
  return [
    `M ${-20 + k} ${430 - k} C ${70 + k} ${260} ${220 - k} ${380 + k} ${180} ${230} S ${300 + k} ${40} ${360} ${120 + k}`,
    `M ${340 - k} ${470} C ${250} ${360 - k} ${380} ${300} ${290 + k} ${200} S ${150} ${120 - k} ${60 + k} ${-20}`,
  ];
}

const FRONT = "M 250 470 C 300 400 230 360 330 300";

// A self-contained SVG (own filter, dither pattern and mask) as a data URL.
function strokeImage(paths: { d: string; color: string; width: number; dither?: boolean }[], seed: number) {
  const body = paths
    .map(
      (p) =>
        `<path d="${p.d}" fill="none" stroke="${p.color}" stroke-width="${p.width}" stroke-linecap="round"${p.dither ? ' mask="url(#m)"' : ""}/>`
    )
    .join("");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 450" width="360" height="450" preserveAspectRatio="none">` +
    `<defs><filter id="b" x="-10%" y="-10%" width="120%" height="120%">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="2" seed="${seed}" result="n"/>` +
    `<feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter>` +
    `<pattern id="d" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><circle cx="3" cy="3" r="1.3" fill="#000"/></pattern>` +
    `<mask id="m" maskUnits="userSpaceOnUse" x="-50" y="-50" width="500" height="600"><rect x="-50" y="-50" width="500" height="600" fill="url(#d)"/></mask></defs>` +
    `<g filter="url(#b)">${body}</g></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function HeroFlyers() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const hover = useRef(false);
  const n = FLYERS.length;

  // bake every card's frames once
  const frames = useMemo(
    () =>
      FLYERS.map((_, k) => {
        const [a, b] = strokes(k);
        return SEEDS.map((seed) => ({
          back: strokeImage(
            [
              { d: a, color: "#fc6444", width: 30 },
              { d: b, color: "#0088ff", width: 24, dither: true },
            ],
            seed
          ),
          front: strokeImage([{ d: FRONT, color: "#fc6444", width: 14, dither: true }], seed),
        }));
      }),
    []
  );

  // visible = hero on screen and the tab in front; both the cycle and the boil stop otherwise
  const visible = useRef(true);
  useEffect(() => {
    const el = root.current!;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // cycle the centre card
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setInterval(() => {
      if (!hover.current && visible.current && !document.hidden) setI((x) => (x + 1) % n);
    }, CYCLE);
    return () => clearInterval(t);
  }, [paused, n]);

  // the boil: flip the visible seed frame directly on the DOM (no React render)
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const el = root.current!;
    let s = 0;
    const t = setInterval(() => {
      if (!visible.current || document.hidden) return;
      s = (s + 1) % SEEDS.length;
      el.dataset.seed = String(s);
    }, BOIL);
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
    <div className="flyers" ref={root} data-seed="0" onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)}>
      <div className="flyer-stack">
        {FLYERS.map((f, k) => {
          const p = pos(k);
          return (
            <article key={f.name} className={`flyer f-${p}`} aria-hidden={p !== "c"}>
              <div className="fl-art back" aria-hidden="true">
                {frames[k].map((fr, s) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={s} className={`fr fr-${s}`} src={fr.back} alt="" decoding="async" />
                ))}
              </div>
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
              <div className="fl-art front" aria-hidden="true">
                {frames[k].map((fr, s) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={s} className={`fr fr-${s}`} src={fr.front} alt="" decoding="async" />
                ))}
              </div>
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
