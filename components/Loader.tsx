"use client";

import { useEffect, useState } from "react";
import { LOGO } from "./Brand";
import { prefersReducedMotion } from "@/lib/fx";

// Intro: the exact official logo. Its rays sweep in one by one (a 16-step mask around the base, one step per ray)
// while the bar fills (its percentage counted in binary underneath), then the wordmark and tagline fade in, then the loader lifts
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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ld-logo" src={LOGO.exact.src} width={LOGO.exact.width} height={LOGO.exact.height} alt="" />
      <div className="bar">
        <i style={{ width: `${pct}%` }} />
      </div>
      <span className="ld-bin">{pct.toString(2).padStart(8, "0")}</span>
    </div>
  );
}
