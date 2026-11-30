import { WordHighlight } from "../Moments";
import { SectionHead } from "./Head";
import { CAMPUSES, SESSIONS } from "@/lib/content";

const speakerCount = SESSIONS.reduce((n, s) => n + s.speakers.length, 0);

export function About() {
  return (
    <section className="s" id="about" data-t="About">
      <div className="w">
        <div className="about">
          <div>
            <p className="label">
              <b>01</b>About the event
            </p>
            <h2 className="h2" style={{ marginTop: 16 }} data-reveal>
              Your guide to the next three to four years of university life
            </h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Through industry-led sessions, interactive activities and networking opportunities, Road to Legacy helps undergraduates explore career paths and prepare for their future in the IT industry.
            </p>
          </div>
          <div className="facts">
            <div className="fact">
              <b data-count="4">4</b>
              <span>Universities</span>
            </div>
            <div className="fact">
              <b data-count="3" data-suffix="rd">3rd</b>
              <span>Edition</span>
            </div>
            <div className="fact">
              <b data-count={SESSIONS.length}>{SESSIONS.length}</b>
              <span>Industry sessions at RTL 2.0</span>
            </div>
            <div className="fact">
              <b data-count={speakerCount}>{speakerCount}</b>
              <span>Speakers at RTL 2.0</span>
            </div>
          </div>
        </div>
        <div className="duo">
          <div className="col" data-reveal>
            <p className="who">For first-years</p>
            <h3>Start with purpose</h3>
            <p>Essential skills, career direction and a cross-university network from day one.</p>
            <p className="tags">Skills · Careers · Community</p>
          </div>
          <div className="col" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <p className="who">For industry</p>
            <h3>Meet the next generation</h3>
            <p>Leaders and mentors share real insight and meet motivated students early, in a room built for honest conversation.</p>
            <p className="tags">Insight · Mentorship · Talent</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Mission() {
  return (
    <section className="s" id="mission" data-t="Mission">
      <div className="w">
        <div className="sh" style={{ marginBottom: 0 }}>
          <p className="label">
            <b>02</b>Our mission
          </p>
          <div>
            <WordHighlight
              text="To empower IT students with a network where they can stay up to date with the latest trends, innovations and opportunities in the tech industry"
              accent="empower IT students"
            />
            <p className="lead" style={{ marginTop: 24 }}>
              We bridge the gap between academia and industry with a space for networking, knowledge-sharing and awareness of the technologies shaping our future.
            </p>
            <div className="pillars">
              {[
                ["Networking", "Meet peers from four universities, plus the professionals already on the road."],
                ["Knowledge-sharing", "Sessions and conversations led by people who build technology every day."],
                ["Awareness", "A clear view of the trends and careers shaping the industry you're entering."],
              ].map(([h, p], i) => (
                <div key={h} className="pillar" data-reveal style={{ "--d": i } as React.CSSProperties}>
                  <p className="n">0{i + 1}</p>
                  <h4>{h}</h4>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Community() {
  return (
    <section className="s collab" id="community" data-t="Collaboration">
      <div className="w">
        <SectionHead
          idx="03"
          label="Collaboration"
          title="Four campuses, one community"
          brush="community"
          lead="Road to Legacy 3.0 is organised by the IEEE Student Branch of the University of Sri Jayewardenepura, in collaboration with AIESEC in the University of Moratuwa, the ACM Student Chapter of UCSC, and the IEEE Student Branch of the University of Kelaniya."
        />
        <ul className="campus" aria-label="Collaborating universities and organizations">
          {CAMPUSES.map((c, i) => (
            <li key={c.code} className="col" data-reveal style={{ "--d": i } as React.CSSProperties}>
              <span className="campus-code" aria-hidden="true">
                {c.code}
              </span>
              <p className="cm">{c.committee}</p>
              <h3 className="univ">{c.name}</h3>
              <p className="role">{c.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
