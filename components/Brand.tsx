import type { CSSProperties, ElementType, ReactNode } from "react";

// Logo rays: wedges fanning up from the base, clipped to the triangle.
export const RAYS = Array.from({ length: 13 }, (_, i) => {
  const N = 13, ox = 50, oy = 64, R = 120;
  const a0 = Math.PI * (i / N), a1 = Math.PI * ((i + 0.68) / N);
  const p = (a: number) => `${(ox - Math.cos(a) * R).toFixed(1)} ${(oy - Math.sin(a) * R).toFixed(1)}`;
  return `M${ox} ${oy}L${p(a0)}L${p(a1)}Z`;
});

export function MarkContent({ animate = false }: { animate?: boolean }) {
  return (
    <>
      <g clipPath="url(#tri)">
        {RAYS.map((d, i) => (
          <path key={i} className={animate ? "ray" : undefined} style={animate ? { animationDelay: `${i * 45}ms` } : undefined} fill="url(#rayg)" d={d} />
        ))}
      </g>
      <text x="50" y="77" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="800" fontSize="13" fill="#fff">
        3.0
      </text>
    </>
  );
}

const ICON_PATHS: Record<string, string> = {
  "i-ig": "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.4 1.4 0 100 2.9 1.4 1.4 0 000-2.9z",
  "i-fb": "M24 12a12 12 0 10-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0024 12z",
  "i-in": "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.7-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 110-4.1 2.1 2.1 0 010 4.1zm1.8 13.1H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
  "i-wa": "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1112 21.8zM20.5 3.5A11.8 11.8 0 001.7 17.7L0 24l6.4-1.7A11.8 11.8 0 0024 12c0-3.2-1.2-6.2-3.5-8.5z",
};

// Shared SVG defs: ray gradient, triangle clip, the logo mark and social icons.
export function Sprites() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="rayg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7a3a" />
          <stop offset="1" stopColor="#e8451c" />
        </linearGradient>
        <clipPath id="tri">
          <path d="M50 2 L97 66 L3 66 Z" />
        </clipPath>
        <symbol id="mark" viewBox="0 0 100 80">
          <MarkContent />
        </symbol>
        {Object.entries(ICON_PATHS).map(([id, d]) => (
          <symbol key={id} id={id} viewBox="0 0 24 24">
            <path d={d} />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}

export function Mark() {
  return (
    <svg viewBox="0 0 100 80">
      <use href="#mark" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <div className="tx">
      <div className="wm">
        ROAD<span>TO</span>
      </div>
      <div className="wm wm2">LEGACY</div>
    </div>
  );
}

export function Logo({ mark }: { mark?: ReactNode }) {
  return (
    <div className="logo">
      {mark ?? <Mark />}
      <Wordmark />
    </div>
  );
}

// 3D poster type: the ::after layer reads its text from data-t (see globals.css).
type FxProps = { children: string; as?: ElementType; style?: CSSProperties };

export function Fire({ children, as: Tag = "span", style }: FxProps) {
  return (
    <Tag className="fire" data-t={children} style={style}>
      {children}
    </Tag>
  );
}

export function Chrome({ children, as: Tag = "span", style }: FxProps) {
  return (
    <Tag className="chrome" data-t={children} style={style}>
      {children}
    </Tag>
  );
}

export function UsjCog() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke="#1e6bd6" strokeWidth="2">
        <circle cx="20" cy="20" r="8" />
        <circle cx="20" cy="20" r="3" fill="#1e6bd6" />
      </g>
      <g fill="#1e6bd6">
        {Array.from({ length: 12 }, (_, k) => (
          <rect key={k} x="18.5" y="2" width="3" height="7" rx="1" transform={`rotate(${k * 30} 20 20)`} />
        ))}
      </g>
    </svg>
  );
}
