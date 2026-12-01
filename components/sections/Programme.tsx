import Link from "next/link";
import type { CSSProperties } from "react";
import { MarkContent } from "../Brand";
import { PhotoChapters, SessionList } from "../Moments";
import { SectionHead } from "./Head";
import { ROADMAP, type Stop } from "@/lib/content";

const STATE: Record<Stop["status"], string> = {
  closed: "Closed",
  next: "Open now",
  upcoming: "Upcoming",
  summit: "The summit",
};

export function Roadmap() {
  // The coral line runs up to the current stop, which carries the logo's sunburst as its marker.
  const nextIdx = Math.max(0, ROADMAP.findIndex((s) => s.status === "next"));
  const prog = `${(nextIdx / ROADMAP.length) * 100 + 2}%`;
  return (
    <section className="s" id="roadmap" data-t="Roadmap">
      <div className="w">
        <SectionHead idx="04" label="Current status" title="The road ahead" brush="road" />
        <ol className="road" data-reveal style={{ "--prog": prog, "--n": ROADMAP.length } as CSSProperties}>
          {ROADMAP.map((s, i) => (
            <li key={s.title} className={`stop${s.status === "closed" ? " done" : ""}${s.status === "next" ? " next" : ""}`} style={{ "--d": i } as CSSProperties} aria-current={s.status === "next" ? "step" : undefined}>
              <span className="pin" aria-hidden="true">
                {s.status === "next" ? (
                  <svg viewBox="0 0 100 70">
                    <MarkContent noLabel />
                  </svg>
                ) : (
                  <i />
                )}
              </span>
              <p className="n">Phase {String(i + 1).padStart(2, "0")}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="state">{STATE[s.status]}</span>
              {s.status === "next" && (
                <Link href="/register" className="road-cta">
                  Register now <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          ))}
        </ol>
        <p className="fine">Dates will be announced on our official channels</p>
      </div>
    </section>
  );
}

export function Memories() {
  return (
    <section className="s" id="memories" data-t="Memories">
      <div className="w">
        <SectionHead idx="05" label="Our memories" title="Moments from past editions" />
        <PhotoChapters />
        <div className="mem-foot">
          <p>Relive the moments from our journey together</p>
          <a className="bt g" href="http://facebook.com/ITlegacySL" target="_blank" rel="noopener">
            See more photos on Facebook
            <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Sessions() {
  return (
    <section className="s" id="sessions" data-t="Sessions">
      <div className="w">
        <SectionHead
          idx="06"
          label="Sessions"
          title="Last time on the road"
          brush="road"
          tone="blue"
          lead="The RTL 2.0 lineup: industry experts across software, security, games and more. The RTL 3.0 lineup will be announced soon."
        />
        <SessionList />
      </div>
    </section>
  );
}
