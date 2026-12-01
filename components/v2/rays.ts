// The RTL ray triangle as geometry, in a 1000-wide viewBox with its origin (the "3.0") at (500, 640):
// sixteen wedge rays, eight a side, split at the vertical and clipped to the triangle like the official mark.
// Used for the summit at the end of the timeline and behind the register banner.

const O = { x: 500, y: 640 };
const HH = 600; // origin to apex
const BH = 430; // half the base
const N = 16;
const R0 = 98;
const FILL = 0.64; // share of each slot the ray fills (the rest is the gap)

const reach = (a: number) => BH / (Math.abs(Math.cos(a)) + (BH * Math.sin(a)) / HH);
const pt = (a: number, r: number) => `${(O.x + Math.cos(a) * r).toFixed(1)} ${(O.y - Math.sin(a) * r).toFixed(1)}`;

export const RAYS = Array.from({ length: N }, (_, k) => {
  const slot = Math.PI / N;
  const mid = slot * (k + 0.5);
  const a1 = mid - (slot * FILL) / 2;
  const a2 = mid + (slot * FILL) / 2;
  return {
    mid,
    d: `M ${pt(a1, R0)} L ${pt(a1, reach(a1))} L ${pt(a2, reach(a2))} L ${pt(a2, R0)} Z`,
    // centre rays first, the outer ones last
    order: Math.round(Math.abs(mid - Math.PI / 2) / slot),
  };
});
