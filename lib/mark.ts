// RTL logo geometry, measured from the official RTL logo (brand package logo.png).
// 16 rays, 11.147° apart and symmetric about the vertical (so a gap runs down the centre).
// Every ray aims at a point just below the base and starts as a sharp tip 13.74 units out from it,
// widening at a fixed rate; the open space around that point is where "3.0" sits.
// Units: the triangle spans x 3–97 and y 2–70.3 in a 100×80 box.

type Pt = [number, number];

export const TRIANGLE: Pt[] = [
  [50, 2],
  [97, 70.3],
  [3, 70.3],
];

const O = { x: 50, y: 72.1 };
const TIP = 13.74;
const SPREAD = 0.0975;

function rayPolygon(i: number): Pt[] {
  const t = ((90 + (i - 7.5) * 11.147) * Math.PI) / 180;
  const u = { x: Math.cos(t), y: -Math.sin(t) };
  const n = { x: Math.sin(t), y: Math.cos(t) };
  const d = 120;
  const h = (d - TIP) * SPREAD;
  return [
    [O.x + u.x * TIP, O.y + u.y * TIP],
    [O.x + u.x * d + n.x * h, O.y + u.y * d + n.y * h],
    [O.x + u.x * d - n.x * h, O.y + u.y * d - n.y * h],
  ];
}

// Sutherland–Hodgman clip of a polygon against the (convex) triangle, so the mark can be drawn
// without an SVG clipPath (favicons and the share image are rendered where clipPath isn't available).
function clipToTriangle(poly: Pt[]): Pt[] {
  let out = poly;
  for (let e = 0; e < 3; e++) {
    const a = TRIANGLE[e], b = TRIANGLE[(e + 1) % 3];
    // the triangle is clockwise in screen space: inside is to the right of each edge
    const inside = (p: Pt) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0;
    const cross = (p: Pt, q: Pt): Pt => {
      const a1 = b[1] - a[1], b1 = a[0] - b[0], c1 = a1 * a[0] + b1 * a[1];
      const a2 = q[1] - p[1], b2 = p[0] - q[0], c2 = a2 * p[0] + b2 * p[1];
      const det = a1 * b2 - a2 * b1;
      return [(b2 * c1 - b1 * c2) / det, (a1 * c2 - a2 * c1) / det];
    };
    const input = out;
    out = [];
    for (let k = 0; k < input.length; k++) {
      const cur = input[k], prev = input[(k + input.length - 1) % input.length];
      if (inside(cur)) {
        if (!inside(prev)) out.push(cross(prev, cur));
        out.push(cur);
      } else if (inside(prev)) out.push(cross(prev, cur));
    }
    if (!out.length) break;
  }
  return out;
}

const f = (v: number) => v.toFixed(2);
const toPath = (p: Pt[]) => `M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}Z`;

/** Unclipped ray paths (the site clips them with the shared #tri clipPath). */
export const RAYS = Array.from({ length: 16 }, (_, i) => toPath(rayPolygon(i)));

/** Ray paths already clipped to the triangle, for places without clipPath support. */
export const RAYS_CLIPPED = Array.from({ length: 16 }, (_, i) => toPath(clipToTriangle(rayPolygon(i))));
