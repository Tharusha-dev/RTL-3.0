"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/fx";

type Tower = { s: number; z: number; o: number; w: number; h: number; acc: "or" | "bl"; win: number[]; ph: number };
type Spark = { x: number; y: number; v: number; s: number; w: number };
type Ring = { x: number; y: number; t: number };

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

// The city: perspective towers with lit windows, neon edges and a curved light road.
export default function CityCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const x = cv.getContext("2d")!;
    const RM = prefersReducedMotion();
    let W = 0, H = 0, D = 1, raf = 0;
    let mx = 0.5, my = 0.5, sx = 0.5, sy = 0.5, scr = window.scrollY;
    let sparks: Spark[] = [];
    let rp: Ring[] = [];

    const B: Tower[] = [];
    [-1, 1].forEach((s) => {
      for (let i = 0; i < 9; i++) {
        B.push({
          s, z: 1 + i * 0.62 + rnd(-0.12, 0.12), o: rnd(0.34, 0.6) + (i % 2) * 0.05, w: rnd(0.16, 0.3), h: rnd(0.9, 1.6),
          acc: Math.random() < 0.35 ? "or" : "bl", win: Array.from({ length: 120 }, () => Math.random()), ph: Math.random() * 6,
        });
      }
    });
    B.sort((a, b) => b.z - a.z);

    const size = () => {
      D = Math.min(window.devicePixelRatio || 1, 1.75);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * D;
      cv.height = H * D;
      x.setTransform(D, 0, 0, D, 0, 0);
    };
    size();

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / Math.max(1, window.innerWidth);
      my = e.clientY / Math.max(1, window.innerHeight);
    };
    const addRing = (px: number, py: number) => rp.push({ x: px, y: py, t: performance.now() });
    const onDown = (e: PointerEvent) => addRing(e.clientX, e.clientY);
    const onRipple = (e: Event) => {
      const { x: px, y: py } = (e as CustomEvent<{ x: number; y: number }>).detail;
      addRing(px, py);
    };
    const onScroll = () => (scr = window.scrollY);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("rtl:ripple", onRipple);
    window.addEventListener("scroll", onScroll, { passive: true });

    // U is a landscape-proportioned width: on portrait screens the towers keep their desktop shape and the view crops to the centre
    const proj = (b: Tower, z: number, vx: number, vy: number) => {
      const k = 1 / z, U = Math.max(W, H * 1.5);
      const cx = vx + b.s * (U * b.o) * k, hw = U * b.w * 0.5 * k, top = vy - H * b.h * k * 0.95, bot = vy + H * 0.32 * k;
      return { inner: cx - b.s * hw, outer: cx + b.s * hw, top, bot, k };
    };

    const frame = () => {
      if (window.innerWidth !== W || window.innerHeight !== H) size();
      if (!W || !H) {
        if (!RM) raf = requestAnimationFrame(frame);
        return;
      }
      sx += (mx - sx) * 0.05;
      sy += (my - sy) * 0.05;
      if (!isFinite(sx + sy)) sx = sy = 0.5;
      const now = performance.now(), vx = W * 0.5 + (sx - 0.5) * -60, vy = H * 0.56 + (sy - 0.5) * -30 - Math.min(scr, H) * 0.12;

      const g = x.createRadialGradient(vx, vy - H * 0.12, 0, vx, vy - H * 0.12, Math.max(W, H) * 0.8);
      g.addColorStop(0, "#1a62f0"); g.addColorStop(0.18, "#0d3bb0"); g.addColorStop(0.45, "#061a5a"); g.addColorStop(1, "#020818");
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      for (let p = -3; p <= 3; p++) {
        const px = vx + p * W * 0.035, a = 0.1 - 0.025 * Math.abs(p), lg = x.createLinearGradient(0, 0, 0, vy);
        lg.addColorStop(0, "rgba(63,169,255,0)"); lg.addColorStop(1, `rgba(120,190,255,${a})`);
        x.fillStyle = lg;
        x.fillRect(px - 1.5, 0, 3, vy);
      }
      const fg = x.createLinearGradient(0, vy, 0, H);
      fg.addColorStop(0, "#0b2f8f"); fg.addColorStop(0.35, "#06185a"); fg.addColorStop(1, "#020818");
      x.fillStyle = fg;
      x.fillRect(0, vy, W, H - vy);
      const eg = x.createRadialGradient(vx, vy + H * 0.05, 0, vx, vy + H * 0.05, W * 0.45);
      eg.addColorStop(0, "rgba(90,170,255,.45)"); eg.addColorStop(1, "rgba(90,170,255,0)");
      x.fillStyle = eg;
      x.fillRect(0, vy, W, H - vy);
      x.lineWidth = 1;
      for (let l = -8; l <= 8; l++) {
        x.strokeStyle = `rgba(63,169,255,${0.1 - 0.008 * Math.abs(l)})`;
        x.beginPath(); x.moveTo(vx, vy); x.lineTo(vx + l * W * 0.22, H); x.stroke();
      }

      for (const b of B) {
        const A = proj(b, b.z, vx, vy), C = proj(b, b.z * 1.22, vx, vy), fade = Math.min(1, 1.8 / b.z);
        x.beginPath(); x.moveTo(A.inner, A.top); x.lineTo(C.inner, C.top); x.lineTo(C.inner, C.bot); x.lineTo(A.inner, A.bot); x.closePath();
        const sg = x.createLinearGradient(A.inner, 0, C.inner, 0);
        sg.addColorStop(0, `rgba(18,70,190,${0.85 * fade + 0.1})`); sg.addColorStop(1, `rgba(6,26,90,${0.9 * fade + 0.1})`);
        x.fillStyle = sg;
        x.fill();
        const fl = Math.min(A.inner, A.outer), fw = Math.abs(A.outer - A.inner), fh = A.bot - A.top;
        const ff = x.createLinearGradient(0, A.top, 0, A.bot);
        ff.addColorStop(0, "rgba(8,30,100,.97)"); ff.addColorStop(1, "rgba(3,12,44,.98)");
        x.fillStyle = ff;
        x.fillRect(fl, A.top, fw, fh);
        // lit windows
        if (b.z < 5) {
          const cols = 6, rows = 20, cw = fw / cols, rh = fh / rows, ww = cw * 0.42, wh = rh * 0.3;
          for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
            const v = b.win[(r * cols + c) % 120];
            if (v < 0.62) continue;
            const tw = RM ? 1 : 0.75 + 0.25 * Math.sin(now * 0.0015 + v * 40 + b.ph);
            x.fillStyle = v > 0.95 ? `rgba(255,150,60,${0.75 * tw * fade + 0.1})` : `rgba(120,190,255,${(0.18 + 0.35 * (v - 0.62)) * tw * fade + 0.05})`;
            x.fillRect(fl + c * cw + (cw - ww) / 2, A.top + r * rh + (rh - wh) / 2, ww, wh);
          }
        }
        const ec = b.acc === "or" ? "255,122,20" : "63,169,255";
        x.save();
        x.shadowBlur = 14 * fade; x.shadowColor = `rgba(${ec},1)`; x.strokeStyle = `rgba(${ec},${0.55 + 0.4 * fade})`; x.lineWidth = Math.max(1, 3 * A.k);
        x.beginPath(); x.moveTo(A.inner, A.bot); x.lineTo(A.inner, A.top); x.lineTo(C.inner, C.top); x.stroke();
        x.lineWidth = 1; x.strokeStyle = `rgba(63,169,255,${0.35 * fade})`;
        x.beginPath(); x.moveTo(A.outer, A.top); x.lineTo(A.inner, A.top); x.stroke();
        x.restore();
      }

      x.save();
      x.lineCap = "round";
      ([["255,122,20", 0, 3.2], ["255,181,71", 0.06, 1.6], ["63,169,255", 0.14, 2]] as const).forEach(([col, off, lw], j) => {
        x.shadowBlur = 18; x.shadowColor = `rgba(${col},1)`; x.strokeStyle = `rgba(${col},.9)`; x.lineWidth = lw;
        x.setLineDash([W * 0.25, W * 0.5]);
        x.lineDashOffset = RM ? 0 : -(now * 0.25 + j * 300);
        const y0 = H * (0.98 - off);
        x.beginPath(); x.moveTo(-W * 0.05, y0); x.bezierCurveTo(W * 0.2, vy + H * 0.14 - off * H * 0.3, W * 0.45, vy + H * 0.04, vx, vy + H * 0.02); x.stroke();
        x.beginPath(); x.moveTo(W * 1.05, y0 + H * 0.02); x.bezierCurveTo(W * 0.82, vy + H * 0.16 - off * H * 0.3, W * 0.58, vy + H * 0.05, vx, vy + H * 0.02); x.stroke();
      });
      x.restore();

      if (!RM && sparks.length < 40 && Math.random() < 0.35) sparks.push({ x: rnd(0, W), y: H + 10, v: rnd(0.3, 1.1), s: rnd(1, 2.6), w: rnd(0, 6) });
      sparks = sparks.filter((s) => {
        s.y -= s.v;
        s.x += Math.sin(s.y * 0.02 + s.w) * 0.3;
        return s.y > -10;
      });
      x.save();
      x.shadowBlur = 8; x.shadowColor = "#ff6a00";
      for (const s of sparks) {
        x.fillStyle = `rgba(255,160,60,${Math.min(1, s.y / H + 0.2).toFixed(2)})`;
        x.beginPath(); x.arc(s.x, s.y, s.s, 0, 7); x.fill();
      }
      x.restore();

      // click: an expanding neon ring
      rp = rp.filter((r) => now - r.t < 1200);
      x.save();
      for (const r of rp) {
        const e = (now - r.t) / 1200, R = e * Math.max(W, H) * 0.25;
        x.shadowBlur = 16; x.shadowColor = "#ff6a00"; x.strokeStyle = `rgba(255,${(170 - 90 * e) | 0},40,${(1 - e).toFixed(2)})`; x.lineWidth = 2.5 * (1 - e) + 0.5;
        x.beginPath(); x.arc(r.x, r.y, R, 0, 7); x.stroke();
      }
      x.restore();

      if (!RM) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("rtl:ripple", onRipple);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas id="city" ref={ref} aria-hidden="true" />;
}
