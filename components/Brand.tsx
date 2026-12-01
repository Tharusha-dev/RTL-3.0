// Official RTL 3.0 logo artwork (from the design team's file), cropped into three pieces in /assets/logo:
//   rtl-mark      — the ray triangle with "3.0"   (560×411)
//   rtl-wordmark  — ROAD TO LEGACY               (682×217)
//   rtl-logo       — the exact full logo with the "Do you speak binary?" tagline (685×714); used for the loader and nav
//   rtl-logo-notag — mark + wordmark, no tagline (682×651)
export const LOGO = {
  exact: { src: "/assets/logo/rtl-logo.webp", width: 685, height: 714 },
  mark: { src: "/assets/logo/rtl-mark.webp", width: 560, height: 411 },
  wordmark: { src: "/assets/logo/rtl-wordmark.webp", width: 682, height: 217 },
  full: { src: "/assets/logo/rtl-logo-notag.webp", width: 682, height: 651 },
};

/** The official ray-triangle mark as an image. Decorative by default; pass `alt` where it stands alone. */
export function LogoMark({ className, alt = "" }: { className?: string; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={LOGO.mark.src} width={LOGO.mark.width} height={LOGO.mark.height} alt={alt} decoding="async" />;
}

/** The exact official logo, tagline included. Decorative by default (pass `alt` where it stands alone). */
export function Logo({ className, alt = "" }: { className?: string; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={LOGO.exact.src} width={LOGO.exact.width} height={LOGO.exact.height} alt={alt} decoding="async" />;
}

const ICON_PATHS: Record<string, string> = {
  "i-ig": "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.4 1.4 0 100 2.9 1.4 1.4 0 000-2.9z",
  "i-yt": "M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.3 31.3 0 000 12a31.3 31.3 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.3 31.3 0 0024 12a31.3 31.3 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z",
  "i-fb": "M24 12a12 12 0 10-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0024 12z",
  "i-in": "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.7-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 110-4.1 2.1 2.1 0 010 4.1zm1.8 13.1H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
  "i-wa": "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1112 21.8zM20.5 3.5A11.8 11.8 0 001.7 17.7L0 24l6.4-1.7A11.8 11.8 0 0024 12c0-3.2-1.2-6.2-3.5-8.5z",
};

// Shared SVG defs: brush and outline filters, the dither mask and social icons.
export function Sprites() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        {/* Shared brush look for strokes outside the hero: a fixed-seed rough edge and a dot dither, matching the flyer cards. */}
        <filter id="brush-s" x="-10%" y="-40%" width="120%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.12" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <pattern id="dots-g" width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="#fff" />
          <circle cx="2.5" cy="2.5" r="1.1" fill="#000" />
        </pattern>
        <mask id="dither-g" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="12000" height="40000">
          <rect x="-4000" y="-4000" width="12000" height="40000" fill="url(#dots-g)" />
        </mask>
        {/* Outline for display text: keep only a ring around the filled glyphs. Unlike -webkit-text-stroke this traces the
            merged letter shape, so overlapping contours inside variable-font glyphs (M, K…) don't show. */}
        <filter id="outline-text" x="-4%" y="-4%" width="108%" height="108%">
          <feMorphology in="SourceAlpha" operator="erode" radius="1.8" result="inner" />
          <feComposite in="SourceGraphic" in2="inner" operator="out" />
        </filter>
        {Object.entries(ICON_PATHS).map(([id, d]) => (
          <symbol key={id} id={id} viewBox="0 0 24 24">
            <path d={d} />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}
