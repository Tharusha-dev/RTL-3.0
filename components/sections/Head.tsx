import type { CSSProperties, ReactNode } from "react";

// A heading word underlined with a hand-painted stroke (same brush as the hero flyers); it paints in when the heading reveals.
export function BrushWord({ children, tone = "coral" }: { children: string; tone?: "coral" | "blue" }) {
  return (
    <span className="bw">
      {children}
      <svg className={`bw-s ${tone}`} viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <g filter="url(#brush-s)">
          <path d="M3 13 C 46 5 118 17 197 8" pathLength={1} mask={tone === "blue" ? "url(#dither-g)" : undefined} />
        </g>
      </svg>
    </span>
  );
}

// Section header: index and label on the left, headline (and optional lead) on the right.
// `brush` names one word of a string title to underline with the painted stroke.
export function SectionHead({
  idx,
  label,
  title,
  lead,
  brush,
  tone,
}: {
  idx: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  brush?: string;
  tone?: "coral" | "blue";
}) {
  let heading: ReactNode = title;
  if (brush && typeof title === "string" && title.includes(brush)) {
    const at = title.indexOf(brush);
    heading = (
      <>
        {title.slice(0, at)}
        <BrushWord tone={tone}>{brush}</BrushWord>
        {title.slice(at + brush.length)}
      </>
    );
  }
  return (
    <div className="sh">
      <div className="label" data-reveal>
        <b>{idx}</b>
        {/* the visible copy decodes from bits as it reveals (see Motion); screen readers get the plain label */}
        <span data-decode aria-hidden="true">
          {label}
        </span>
        <span className="sr">{label}</span>
      </div>
      <div>
        <h2 className="h2" data-reveal>
          {heading}
        </h2>
        {lead && (
          <p className="lead" data-reveal style={{ "--d": 1 } as CSSProperties}>
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}
