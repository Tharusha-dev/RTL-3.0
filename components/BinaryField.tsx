"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, toast } from "@/lib/fx";

// "Do you speak binary?": a faint field of 0s and 1s fixed behind the page.
//  - a few bits flip each frame and a slow wave breathes through the field
//  - bits near the cursor brighten and warm from blue to coral
//  - a click sends a ring out through the field ("rtl:ripple" events do the same)
// Also owns the small binary extras: the tab title while away, a console note and the ↑↑↓↓ easter egg.
// Drawn at ~30fps, only while the tab is visible; reduced motion gets one static frame.

const CELL = 32;
const FPS = 30;
const RING_MS = 2200;
const BLUE = [0, 136, 255];
const CORAL = [252, 100, 68];

type Ring = { x: number; y: number; t: number };

export default function BinaryField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const RM = prefersReducedMotion();

    let W = 0,
      H = 0,
      cols = 0,
      rows = 0,
      bits: string[] = [];
    let mx = -999,
      my = -999,
      sx = -999,
      sy = -999;
    let rings: Ring[] = [];
    let raf = 0,
      last = 0;

    const size = () => {
      const D = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * D;
      cv.height = H * D;
      ctx.setTransform(D, 0, 0, D, 0, 0);
      cols = Math.ceil(W / CELL);
      rows = Math.ceil(H / CELL);
      bits = Array.from({ length: cols * rows }, () => (Math.random() < 0.5 ? "0" : "1"));
      if (RM) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (!RM) {
        for (let i = 0; i < 3; i++) {
          const k = (Math.random() * bits.length) | 0;
          bits[k] = bits[k] === "0" ? "1" : "0";
        }
      }
      sx += (mx - sx) * 0.18;
      sy += (my - sy) * 0.18;
      const now = performance.now();
      rings = rings.filter((r) => now - r.t < RING_MS);
      const scroll = window.scrollY;
      const base = "12px 'JetBrains Mono', ui-monospace, monospace";
      ctx.font = base;
      let fontIsBase = true;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = c * CELL + CELL / 2;
          const py = r * CELL + CELL / 2;
          let k = Math.max(0, 1 - Math.hypot(px - sx, py - sy) / 150) * 0.75;
          for (const q of rings) {
            const age = now - q.t;
            const off = Math.abs(Math.hypot(px - q.x, py - q.y) - age * 0.6);
            if (off < 48) k = Math.max(k, 0.6 * (1 - off / 48) * (1 - age / RING_MS));
          }
          const ch = bits[r * cols + c];
          if (k < 0.03) {
            const wave = Math.sin(px * 0.008 + py * 0.005 + t * 0.0006 + scroll * 0.0015);
            if (!fontIsBase) {
              ctx.font = base;
              fontIsBase = true;
            }
            ctx.fillStyle = `rgba(0,136,255,${(0.065 + 0.03 * wave).toFixed(3)})`;
          } else {
            const u = Math.min(1, k / 0.75);
            const col = BLUE.map((b, i) => Math.round(b + (CORAL[i] - b) * u));
            ctx.font = `${12 + Math.round(k * 5)}px 'JetBrains Mono', ui-monospace, monospace`;
            fontIsBase = false;
            ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${(0.16 + 0.4 * k).toFixed(3)})`;
          }
          ctx.fillText(ch, px, py);
        }
      }
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || t - last < 1000 / FPS) return;
      last = t;
      draw(t);
    };

    const ripple = (x: number, y: number) => {
      if (RM) return;
      rings.push({ x, y, t: performance.now() });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (sx < -900) {
        sx = mx;
        sy = my;
      }
    };
    const onLeave = () => {
      mx = my = -999;
    };
    // mouse clicks only: on touch, every scroll starts with a pointerdown
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") ripple(e.clientX, e.clientY);
    };
    const onRipple = (e: Event) => {
      const d = (e as CustomEvent<{ x: number; y: number }>).detail;
      ripple(d?.x ?? W / 2, d?.y ?? H / 2);
    };
    const storm = () => {
      for (let i = 0; i < 9; i++) setTimeout(() => ripple(Math.random() * W, Math.random() * H), i * 240);
    };

    // ↑ ↑ ↓ ↓ outside a form field
    const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown"];
    let p = 0;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input,textarea,select,[contenteditable]")) return;
      p = e.key === seq[p] ? p + 1 : e.key === seq[0] ? 1 : 0;
      if (p === seq.length) {
        p = 0;
        storm();
        toast("// overclock engaged: legacy mode");
      }
    };

    // the tab says "RTL" in binary while the visitor is away
    const title = document.title;
    const onVis = () => {
      document.title = document.hidden ? "01010010 01010100 01001100" : title;
    };

    size();
    window.addEventListener("resize", size);
    if (!RM) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("rtl:ripple", onRipple);
      window.addEventListener("keydown", onKey);
      raf = requestAnimationFrame(loop);
    }
    document.addEventListener("visibilitychange", onVis);

    if (!(window as unknown as { __rtlHi?: boolean }).__rtlHi) {
      (window as unknown as { __rtlHi?: boolean }).__rtlHi = true;
      console.log(
        "%c Do you speak binary? ",
        "background:#fc6444;color:#130c26;font-weight:600;padding:4px 8px;border-radius:4px",
        "\n01001000 01101001, you found the console. Try ↑ ↑ ↓ ↓ on the page."
      );
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("rtl:ripple", onRipple);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVis);
      document.title = title;
    };
  }, []);

  return <canvas ref={ref} className="bin-field" aria-hidden="true" />;
}
