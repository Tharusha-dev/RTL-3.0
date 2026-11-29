import { Fragment } from "react";
import { Chrome, Fire, Logo, UsjCog } from "../Brand";
import RegisterButton from "../RegisterButton";
import { TAPES, WHATSAPP } from "@/lib/content";

export function Hero() {
  return (
    <section id="hero" data-t="Home">
      <Logo />
      <h1 className="big" aria-label="RTL 3.0">
        <Chrome>RTL3.0</Chrome>
      </h1>
      <p className="sub" aria-label="Coming soon">
        <Fire>Coming soon</Fire>
      </p>
      <p className="lead" style={{ margin: "14px auto 0", maxWidth: 620, color: "#d5e3ff" }}>
        Welcome to RTL — where innovation, collaboration and growth bring tech minds together. Join us in shaping the future of technology.
      </p>
      <div className="cta">
        <RegisterButton />
        <a className="bt b" href={WHATSAPP} target="_blank" rel="noopener">
          Join the network
        </a>
      </div>
      <div className="hero-meta">
        <span>
          Status · <b><span className="x">●</span> OC applications closed</b>
        </span>
        <span>
          Next · <b>Delegate registration</b>
        </span>
        <span>
          By · <b>IEEE SB USJ × IT Legacy</b>
        </span>
      </div>
    </section>
  );
}

// White organizer strip, like the poster footers.
export function Strip() {
  return (
    <div className="strip">
      <div className="tab">
        <div className="usj">
          <UsjCog />
          <div>
            <b>University of Sri Jayewardenepura</b>
            <span>IEEE Student Branch</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TapeText({ items }: { items: string[] }) {
  // Rendered twice so the marquee can loop seamlessly at -50%.
  const run = [...items, ...items];
  return (
    <div>
      {run.map((x, i) => (
        <Fragment key={i}>
          <span>{x}</span>
          <em>|</em>
        </Fragment>
      ))}
    </div>
  );
}

// Crossing ribbons, after the "Applications Open" poster.
export function Tapes() {
  return (
    <div className="tapes" aria-hidden="true">
      <div className="tape t1">
        <TapeText items={TAPES.top} />
      </div>
      <div className="tape t2">
        <TapeText items={TAPES.bottom} />
      </div>
    </div>
  );
}
