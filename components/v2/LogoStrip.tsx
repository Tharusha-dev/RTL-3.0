"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, wrap } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { LOGO_ROW } from "@/lib/content";

const CRUISE_SPEED = -60; // px/sec leftward drift

function LogoItems({ duplicate = false }: { duplicate?: boolean }) {
  return LOGO_ROW.map((l) => (
    <li key={duplicate ? `${l.src}-2` : l.src} aria-hidden={duplicate || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={l.src}
        alt={duplicate ? "" : l.alt}
        draggable={false}
        className={[l.raw && "raw", l.tall && "tall"].filter(Boolean).join(" ") || undefined}
      />
    </li>
  ));
}

/**
 * Interactive partner logo strip: drifts smoothly, eases to a stop when hovered,
 * and supports pointer/touch dragging with momentum in either direction.
 */
export default function LogoStrip() {
  const reduce = useReducedMotion();
  const stripRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const halfRef = useRef(0);
  const x = useMotionValue(0);

  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const pointerInteractingRef = useRef(false);
  const draggingRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  const driftVelRef = useRef(CRUISE_SPEED);
  const inertiaRef = useRef(0);
  const dragVelRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      const half = el.scrollWidth / 2;
      if (half > 0) {
        halfRef.current = half;
        x.set(wrap(-half, 0, x.get()));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [x]);

  useAnimationFrame((_, dt) => {
    const half = halfRef.current;
    if (half <= 0) return;

    const step = Math.min(dt, 50) / 1000;
    const paused = Boolean(reduce) || hoveredRef.current || focusedRef.current || draggingRef.current;
    const targetDrift = paused ? 0 : CRUISE_SPEED;

    // Ease smoothly to a stop when hovering/waiting, and ramp back up gently on leave.
    const rate = targetDrift === 0 ? 4.8 : 4.2;
    driftVelRef.current += (targetDrift - driftVelRef.current) * (1 - Math.exp(-step * rate));
    if (targetDrift === 0 && Math.abs(driftVelRef.current) < 0.25) {
      driftVelRef.current = 0;
    }

    if (!draggingRef.current) {
      if (Math.abs(inertiaRef.current) > 0.5) {
        inertiaRef.current *= Math.exp(-step * 4.5);
      } else {
        inertiaRef.current = 0;
      }

      const v = driftVelRef.current + inertiaRef.current;
      if (v !== 0) {
        x.set(wrap(-half, 0, x.get() + v * step));
      }
    }
  });

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerInteractingRef.current = true;
    draggingRef.current = true;
    focusedRef.current = false;
    setDragging(true);
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    dragVelRef.current = 0;
    inertiaRef.current = 0;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dtMs = Math.max(now - lastTimeRef.current, 1);
    const half = halfRef.current;
    if (half > 0) {
      x.set(wrap(-half, 0, x.get() + dx));
    }
    const instVel = (dx / dtMs) * 1000;
    dragVelRef.current = dragVelRef.current * 0.65 + instVel * 0.35;
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    focusedRef.current = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (e.pointerType === "touch") {
      hoveredRef.current = false;
    } else {
      const rect = stripRef.current?.getBoundingClientRect();
      hoveredRef.current = Boolean(
        rect &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      );
    }
    const idleMs = performance.now() - lastTimeRef.current;
    inertiaRef.current = idleMs > 80 ? 0 : Math.max(-1200, Math.min(1200, dragVelRef.current));
    requestAnimationFrame(() => {
      pointerInteractingRef.current = false;
    });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const half = halfRef.current;
    if (half <= 0) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      x.set(wrap(-half, 0, x.get() + 120));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      x.set(wrap(-half, 0, x.get() - 120));
    }
  };

  return (
    <div
      ref={stripRef}
      className="lstrip"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") hoveredRef.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch" && !draggingRef.current) hoveredRef.current = false;
      }}
    >
      <p className="lstrip-k">Organized with</p>
      <div
        className={`lstrip-view${dragging ? " dragging" : ""}`}
        role="region"
        aria-label="Partner organizations, drag to scroll"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        onFocus={(e) => {
          if (!pointerInteractingRef.current && e.currentTarget.matches(":focus-visible")) {
            focusedRef.current = true;
          }
        }}
        onBlur={() => {
          focusedRef.current = false;
        }}
      >
        <motion.ul ref={trackRef} className="lstrip-track" style={{ x }}>
          <LogoItems />
          <LogoItems duplicate />
        </motion.ul>
      </div>
    </div>
  );
}
