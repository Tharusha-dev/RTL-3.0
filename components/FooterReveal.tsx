"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/fx";

// Overscroll pull-up reveal banner tucked under .page-content:
// reveals ROAD TO LEGACY 3.0 only while pulling past the bottom of the page, then glides back under the footer.
export default function FooterReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let overscroll = 0;
    let pull = 0;
    let locked = false;
    let armed = false;
    let lastWheel = 0;
    let touchY: number | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;

    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const atBottom = () => {
      const r = document.scrollingElement || document.documentElement;
      return r.scrollHeight - r.clientHeight - r.scrollTop <= 3;
    };

    const clearTimers = () => {
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
    };

    const reset = () => {
      clearTimers();
      overscroll = 0;
      pull = 0;
      locked = false;
      armed = false;
      delete document.body.dataset.footerPulling;
      delete document.body.dataset.footerHighlight;
      document.body.style.removeProperty("--footer-pull");
    };

    const advance = (delta: number, threshold: number, mult: number) => {
      if (delta <= 0) {
        if (pull > 0 || overscroll > 0) reset();
        return;
      }
      if (locked) return;
      const prev = overscroll;
      overscroll += delta;
      if (overscroll <= threshold) return;
      const past = overscroll - Math.max(prev, threshold);
      const maxH = el.offsetHeight || 1;
      pull = Math.min(maxH, pull + past * mult * (0.55 - (0.3 * pull) / maxH));
      document.body.dataset.footerPulling = "";
      document.body.style.setProperty("--footer-pull", `${pull.toFixed(2)}px`);

      if (pull >= maxH - 0.5) {
        pull = maxH;
        locked = true;
        document.body.style.setProperty("--footer-pull", `${maxH}px`);
        document.body.dataset.footerHighlight = "";
        if (idleTimer) {
          clearTimeout(idleTimer);
          idleTimer = null;
        }
        holdTimer = setTimeout(reset, 780);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (prefersReducedMotion() || e.ctrlKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.deltaY === 0) return;

      const now = performance.now();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      const dy = e.deltaY * unit;

      if (dy < 0) {
        if (pull > 0 || overscroll > 0) reset();
        return;
      }

      if (!atBottom()) {
        if (pull > 0) reset();
        return;
      }

      if (!locked && now - lastWheel >= 200 && pull === 0) {
        armed = true;
        overscroll = 0;
      }
      lastWheel = now;
      if (!armed && pull === 0) armed = true;

      advance(dy, 120, 1);

      if (pull > 0 && !locked) {
        if (idleTimer) clearTimeout(idleTimer);
        idleTimer = setTimeout(reset, 200);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (prefersReducedMotion() || e.touches.length !== 1) return;
      if (!atBottom()) {
        touchY = null;
        return;
      }
      touchY = e.touches[0].clientY;
      armed = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (prefersReducedMotion() || touchY === null || e.touches.length !== 1) return;
      if (!atBottom()) {
        if (pull > 0) reset();
        touchY = e.touches[0].clientY;
        return;
      }
      const curY = e.touches[0].clientY;
      const dy = touchY - curY;
      touchY = curY;
      advance(dy, 52, 3);
    };

    const onTouchEnd = () => {
      touchY = null;
      if (!locked && (pull > 0 || overscroll > 0)) reset();
    };

    const onScroll = () => {
      if ((pull > 0 || overscroll > 0) && !atBottom()) reset();
    };

    const onRmChange = () => {
      if (rmQuery.matches) reset();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    rmQuery.addEventListener("change", onRmChange);

    return () => {
      clearTimers();
      reset();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
      rmQuery.removeEventListener("change", onRmChange);
    };
  }, []);

  return (
    <div ref={ref} className="footer-reveal" aria-hidden="true">
      <span>
        Road to Legacy <b>3.0</b>
      </span>
    </div>
  );
}
