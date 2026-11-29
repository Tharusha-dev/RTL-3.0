import { Fire } from "../Brand";
import { MEMORIES, ROADMAP, SESSIONS, type Stop } from "@/lib/content";

function StopStatus({ status }: { status: Stop["status"] }) {
  switch (status) {
    case "closed":
      return (
        <div className="stamp">
          <Fire>Closed</Fire>
        </div>
      );
    case "next":
      return <span className="badge next">Coming soon</span>;
    case "upcoming":
      return <span className="badge">Upcoming</span>;
    case "summit":
      return <span className="badge">The summit</span>;
  }
}

export function Roadmap() {
  return (
    <section className="s" id="roadmap" data-t="Roadmap">
      <div className="w">
        <div className="kick rv">
          <b>04</b> Current status &amp; phases
        </div>
        <h2 className="rv">
          The road <Fire style={{ fontSize: "1.04em" }}>ahead</Fire>
        </h2>
        <div className="road">
          {ROADMAP.map((s, i) => (
            <div key={s.title} className={`stop panel${s.status === "closed" ? " done" : ""}${s.status === "summit" ? " star" : ""} rv`}>
              <div className="bn">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <StopStatus status={s.status} />
            </div>
          ))}
        </div>
        <p className="rv" style={{ color: "var(--mute)", marginTop: 18, fontSize: ".85rem" }}>
          Dates will be announced on our official channels.
        </p>
      </div>
    </section>
  );
}

export function Memories() {
  return (
    <section className="s" id="memories" data-t="Memories">
      <div className="w">
        <div className="head">
          <div>
            <div className="kick rv">
              <b>05</b> Our memories
            </div>
            <h2 className="rv" style={{ margin: 0 }}>
              Relive <Fire style={{ fontSize: "1.04em" }}>RTL 2.0</Fire>
            </h2>
          </div>
          <a className="bt b rv" href="http://facebook.com/ITlegacySL" target="_blank" rel="noopener">
            More on Facebook ↗
          </a>
        </div>
        <div className="mem rv">
          {MEMORIES.map((m) => (
            <a key={m.src} href={m.href} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element -- plain img keeps the exact object-fit grid styling */}
              <img src={m.src} alt="Road to Legacy 2.0 moment" loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Sessions() {
  return (
    <section className="s" id="sessions" data-t="Sessions">
      <div className="w">
        <div className="kick rv">
          <b>06</b> Sessions
        </div>
        <h2 className="rv">
          Last time <Fire style={{ fontSize: "1.04em" }}>on the road</Fire>
        </h2>
        <p className="lead rv">A look at the RTL 2.0 lineup: industry experts across software, security, games and more. The RTL 3.0 lineup will be announced soon.</p>
        <div className="ses">
          {SESSIONS.map((s) => (
            <div key={s.title} className="panel lift rv">
              <span className="co">{s.company}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="note rv">
          <i className="dot" />
          RTL 3.0 sessions — announcing soon
        </div>
      </div>
    </section>
  );
}
