"use client";

import { useEffect, useRef, useState } from "react";
import { CHAPTERS, INTERESTS, SESSIONS } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/fx";

// Progress (0..1) of a tall section scrolling past the viewport, read passively on scroll.
function useScrollProgress<T extends HTMLElement>(ref: React.RefObject<T | null>, onProgress: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      onProgress(Math.min(1, Math.max(0, -r.top / span)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    read();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, onProgress]);
}

// Moment 1 — photo chapters: the photo stays pinned while three chapters step past it.
export function PhotoChapters() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useScrollProgress(ref, (p) => setActive(Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length * 0.999))));

  return (
    <div className="chapters" ref={ref} style={{ "--n": CHAPTERS.length } as React.CSSProperties}>
      <div className="chapters-pin">
        <ol className="chapters-list">
          {CHAPTERS.map((c, i) => (
            <li key={c.title} className={i === active ? "on" : undefined} aria-current={i === active ? "true" : undefined}>
              <span className="n">0{i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>
        <div className="chapters-art" data-reveal>
          {/* flyer-style strokes: one behind the frame, one over its corner; they shift with each chapter */}
          <svg className="ca-strokes back" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <g filter="url(#brush-s)">
              <path className={`ca coral c${active}`} d="M 330 -30 C 420 40 300 120 410 190" pathLength={1} />
            </g>
          </svg>
          <div className="chapters-photo">
            {CHAPTERS.map((c, i) => (
              <a key={c.title} href={c.href} target="_blank" rel="noopener" className={`ph${i === active ? " on" : ""}`} tabIndex={i === active ? 0 : -1} aria-hidden={i !== active}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.photo.src} alt={c.photo.alt} loading="lazy" />
              </a>
            ))}
          </div>
          <svg className="ca-strokes front" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <g filter="url(#brush-s)">
              <path className={`ca blue c${active}`} d="M -20 250 C 30 220 20 330 110 290" pathLength={1} mask="url(#dither-g)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

// Moment 2 — word highlight: the mission sentence brightens word by word as it scrolls through the screen.
export function WordHighlight({ text, accent }: { text: string; accent: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const accentWords = accent.split(" ");
  const start = text.indexOf(accent) >= 0 ? text.slice(0, text.indexOf(accent)).split(" ").length - 1 : -1;
  const [lit, setLit] = useState(words.length);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // fully lit once the sentence's middle reaches 40% of the viewport height
      const p = (window.innerHeight * 0.85 - r.top) / Math.max(1, window.innerHeight * 0.85 - window.innerHeight * 0.4 + r.height * 0.5);
      setLit(Math.round(Math.min(1, Math.max(0, p)) * words.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    read();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [words.length]);

  return (
    <p className="quote wh" ref={ref} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className={`${i < lit ? "lit" : ""}${start >= 0 && i >= start && i < start + accentWords.length ? " acc" : ""}`}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

// "What do you enjoy?" — pick an interest and the matching RTL 2.0 sessions come forward.
export function SessionList() {
  const [pick, setPick] = useState<string | null>(null);
  const match = pick ? INTERESTS.find((x) => x.id === pick)!.sessions : null;

  return (
    <>
      <div className="picker" role="group" aria-label="Filter sessions by interest">
        <span className="picker-q">What do you enjoy?</span>
        {INTERESTS.map((x) => (
          <button key={x.id} type="button" aria-pressed={pick === x.id} onClick={() => setPick(pick === x.id ? null : x.id)}>
            {x.label}
          </button>
        ))}
        {pick && (
          <button type="button" className="clear" onClick={() => setPick(null)}>
            Show all
          </button>
        )}
      </div>
      <div className="ses">
        {SESSIONS.map((s, i) => (
          <article key={s.title} data-reveal style={{ "--d": i % 3 } as React.CSSProperties} className={`row${match && !match.includes(i) ? " dim" : ""}${match && match.includes(i) ? " hit" : ""}`}>
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="co">{s.company}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <ul className="spk">
              {s.speakers.map((sp) => (
                <li key={sp.name} className="sp">
                  <span className="sp-ph">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sp.photo} alt={sp.name} loading="lazy" width={72} height={72} />
                  </span>
                  <div>
                    <b>{sp.name}</b>
                    <span>{sp.role}</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
