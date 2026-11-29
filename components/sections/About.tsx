import { Chrome, Fire } from "../Brand";
import { WHATSAPP } from "@/lib/content";

export function About() {
  return (
    <section className="s" id="about" data-t="About">
      <div className="w">
        <div className="kick rv">
          <b>01</b> About the event
        </div>
        <div className="intro">
          <div>
            <h2 className="rv">
              Road to Legacy <Chrome>3.0</Chrome>
            </h2>
            <p className="lead rv">
              An inspiring event for first-year undergrads passionate about Information Technology! This is your guide to planning the next 3–4 years of university life, with
              opportunities to connect and grow with peers from different universities.
            </p>
            <div className="cta rv" style={{ justifyContent: "flex-start" }}>
              <a className="bt b" href={WHATSAPP} target="_blank" rel="noopener">
                Join the network
              </a>
            </div>
          </div>
          <div className="facts">
            {[
              ["3", "Universities"],
              ["3rd", "Edition"],
              ["1st", "Years · IT undergrads"],
              ["∞", "Connections to make"],
            ].map(([big, label]) => (
              <div key={label} className="panel fact rv">
                <Chrome as="b">{big}</Chrome>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="duo">
          <div className="panel lift rv">
            <div className="n">
              <b>01</b> / First-years
            </div>
            <div>
              <h3>
                Start with
                <br />
                purpose
              </h3>
              <p className="lead">
                Guiding first-year undergraduates to shape their journey with purpose: essential skills, career direction and a cross-university network from day one.
              </p>
            </div>
            <div className="tags">
              <span>Skills</span>
              <span>Careers</span>
              <span>Community</span>
            </div>
          </div>
          <div className="panel lift rv">
            <div className="n">
              <b>02</b> / Industry
            </div>
            <div>
              <h3>
                Learn from
                <br />
                the leaders
              </h3>
              <p className="lead">Industry leaders and mentors share real insight and meet motivated students early, in a room built for honest conversation.</p>
            </div>
            <div className="tags">
              <span>Insight</span>
              <span>Mentorship</span>
              <span>Talent</span>
            </div>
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
        <div className="kick rv">
          <b>02</b> Our mission
        </div>
        <div className="panel mission rv">
          <blockquote>
            Our mission is to <em>empower IT students</em> by creating a network where they can stay up to date with the latest trends, innovations and opportunities in the tech
            industry.
          </blockquote>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>
            We aim to bridge the gap between academia and industry by providing a space for networking, knowledge-sharing and awareness-building about the technologies shaping our
            future.
          </p>
          <div className="pillars">
            <div className="pillar">
              <h4>Networking</h4>
              <p>Meet peers from USJ, UOC and UOM, plus the professionals already on the road.</p>
            </div>
            <div className="pillar">
              <h4>Knowledge-sharing</h4>
              <p>Sessions and conversations led by people who build technology every day.</p>
            </div>
            <div className="pillar">
              <h4>Awareness</h4>
              <p>A clear view of the trends and careers shaping the industry you&apos;re entering.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Community() {
  return (
    <section className="s" id="community" data-t="Community">
      <div className="w">
        <div className="kick rv">
          <b>03</b> IT Legacy
        </div>
        <h2 className="rv">
          Three campuses,
          <br />
          <Fire style={{ fontSize: "1.04em" }}>one community</Fire>
        </h2>
        <p className="lead rv">
          IT Legacy is a community of IT students from UOM, USJ and UOC, united to explore technology, innovation and collaboration. Road to Legacy is its flagship event, organized
          with the IEEE Student Branch of the University of Sri Jayewardenepura.
        </p>
        <div className="trio">
          {[
            ["USJ", "University of Sri Jayewardenepura"],
            ["UOC", "University of Colombo"],
            ["UOM", "University of Moratuwa"],
          ].map(([code, name]) => (
            <div key={code} className="panel lift rv">
              <Chrome>{code}</Chrome>
              <p>{name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
