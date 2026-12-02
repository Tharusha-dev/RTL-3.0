"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/fx";

// Custom cursor for mouse users: a coral dot that tracks the pointer exactly and a thin blue ring that trails it.
// Over links and buttons the ring opens up, turns coral and reads "1" (signal on); pressing squeezes it.
// Over text fields the native text caret comes back. Touch devices and coarse pointers keep the system cursor.

const INTERACTIVE = "a,button,[role=button],label,summary,select,.fl-pause,.lstrip-view";
const TEXT = "input:not([type=checkbox]):not([type=radio]),textarea,[contenteditable]";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;
    const RM = prefersReducedMotion();
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      raf = 0,
      seen = false;

    const place = () => {
      d.style.transform = `translate(${x}px,${y}px)`;
      r.style.transform = `translate(${rx}px,${ry}px)`;
    };
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      place();
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      // snap the ring on first sight and whenever the pointer comes back from outside the page,
      // and always re-show: leaving the window (tab switch, address bar, alt-tab) hides it
      if (!seen || RM) {
        rx = x;
        ry = y;
        seen = true;
      }
      root.classList.add("cursor-on");
      const t = e.target as Element | null;
      root.classList.toggle("cursor-link", !!t?.closest(INTERACTIVE));
      root.classList.toggle("cursor-text", !!t?.closest(TEXT));
      if (RM) place();
      else if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      seen = false;
      root.classList.remove("cursor-on", "cursor-down");
    };
    const onDown = () => root.classList.add("cursor-down");
    const onUp = () => root.classList.remove("cursor-down");
    // a press released outside the window, or a tab switch mid-press, never sends pointerup here
    const onAway = () => {
      if (document.hidden) onLeave();
      else root.classList.remove("cursor-down");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("blur", onAway);
    document.addEventListener("visibilitychange", onAway);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onAway);
      document.removeEventListener("visibilitychange", onAway);
      root.classList.remove("has-cursor", "cursor-on", "cursor-link", "cursor-text", "cursor-down");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cur-ring" aria-hidden="true">
        <span>1</span>
      </div>
      <div ref={dot} className="cur-dot" aria-hidden="true" />
    </>
  );
}
