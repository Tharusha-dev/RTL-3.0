"use client";

import { useEffect, useState } from "react";
import { MarkContent, Wordmark } from "./Brand";
import { prefersReducedMotion } from "@/lib/fx";

// Intro: the logo's petals animate in one by one while the bar fills, then the loader lifts
// and marks the page ready so the hero copy can rise in.
export default function Loader() {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const done = () => {
      setGone(true);
      document.body.classList.add("ready");
    };
    if (prefersReducedMotion()) {
      done();
      return;
    }
    let n = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      n = Math.min(100, n + Math.max(1, Math.ceil((100 - n) / 9)));
      setPct(n);
      timer = n < 100 ? setTimeout(tick, 50) : setTimeout(done, 350);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="ld" className={gone ? "gone" : undefined} aria-hidden="true">
      <div className="logo">
        <svg viewBox="0 0 100 80">
          <MarkContent animate />
        </svg>
        <Wordmark />
      </div>
      <div className="bar">
        <i style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
