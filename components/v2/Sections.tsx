import BinaryLab from "./BinaryLab";
import { FaqV2, Head, RegisterBand, ScrollWords, SessionsRail } from "./Blocks";
import MemoryTunnel from "./MemoryTunnel";
import Timeline from "./Timeline";
import { Rise } from "./motion/core";
import Orbit from "./Orbit";
import { CURRENT_SPEAKERS } from "@/lib/content";

export function AboutV2() {
  return (
    <section className="s" id="about" data-t="About">
      <div className="w">
        <Head
          n={1}
          label="About the event"
          title="Your guide to the next three to four years of university life"
          accent={["guide"]}
          lead="Through industry-led sessions, interactive activities and networking opportunities, Road to Legacy helps undergraduates explore career paths and prepare for their future in the IT industry."
        />
        <div className="duo2">
          <Rise className="duo2-c spot">
            <p className="who">For first-years</p>
            <h3>Start with purpose</h3>
            <p>Essential skills, career direction and a cross-university network from day one.</p>
            <p className="tags">Skills · Careers · Community</p>
          </Rise>
          <Rise className="duo2-c spot" delay={0.1}>
            <p className="who">For industry</p>
            <h3>Meet the next generation</h3>
            <p>Leaders and mentors share real insight and meet motivated students early, in a room built for honest conversation.</p>
            <p className="tags">Insight · Mentorship · Talent</p>
          </Rise>
        </div>
      </div>
    </section>
  );
}

export function MissionV2() {
  return (
    <section className="s mission2" id="mission" data-t="Mission">
      <div className="w">
        <Head n={2} label="Our mission" title="Bridging academia and industry" />
        <ScrollWords
          text="Empowering IT undergraduates with real industry networks, insight, and direction."
          accent="IT undergraduates"
        />
        <div className="pillars">
          {[
            ["Networking", "Four campuses, one industry network."],
            ["Knowledge-sharing", "Direct insight from working engineers."],
            ["Awareness", "Clarity on modern tech careers."],
          ].map(([h, p], i) => (
            <Rise key={h} className="pillar spot" delay={i * 0.1}>
              <p className="n">{(i + 1).toString(2).padStart(3, "0")}</p>
              <h4>{h}</h4>
              <p>{p}</p>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BinaryV2() {
  return (
    <section className="s" id="binary" data-t="Binary">
      <div className="w">
        <Head
          n={3}
          label="Do you speak binary?"
          title="Everything you will build comes down to two symbols"
          accent={["two", "symbols"]}
          lead="Every letter you type is stored as eight bits. Try it below, then switch the bits yourself and spell the road we're on."
        />
        <BinaryLab />
      </div>
    </section>
  );
}

export function CommunityV2() {
  return (
    <section className="s collab" id="community" data-t="Collaboration">
      <div className="w">
        <Head
          n={4}
          label="Collaboration"
          title="Four campuses, one community"
          accent={["community"]}
          lead="Road to Legacy 3.0 is organized by the IEEE Student Branch of the University of Sri Jayewardenepura, in collaboration with AIESEC in the University of Moratuwa, the ACM Student Chapter of UCSC, and the IEEE Student Branch of the University of Kelaniya."
        />
        <Orbit />
      </div>
    </section>
  );
}

export function RoadmapSection() {
  return (
    <section className="s" id="roadmap" data-t="Roadmap">
      <div className="w">
        <Head n={5} label="Current status" title="The road ahead" accent={["road"]} />
      </div>
      <Timeline />
    </section>
  );
}

export function MemoriesSection() {
  return (
    <section className="s mem2" id="memories" data-t="Memories">
      <MemoryTunnel />
    </section>
  );
}

export function SpeakersSection() {
  return (
    <section className="s speakers2" id="speakers" data-t="Speakers">
      <div className="w">
        <Head
          n={7}
          label="RTL 3.0 speakers"
          title="Meet the speakers"
          accent={["speakers"]}
          lead="Meet the confirmed industry voices joining us at Road to Legacy 3.0."
        />
        <div className="spk-grid">
          {CURRENT_SPEAKERS.map((speaker, i) => (
            <Rise key={speaker.name} className="spk-card spot" delay={(i % 4) * 0.08} y={24}>
              <div className="spk-head">
                <span className="spk-n">{(i + 1).toString(2).padStart(3, "0")}</span>
                <span className="spk-live">{speaker.session}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="spk-photo">
                <img src={speaker.photo} alt={speaker.name} loading="lazy" width={480} height={600} />
              </div>
              <div className="spk-copy">
                <h3>{speaker.name}</h3>
                <ul className="spk-roles">
                  {speaker.roles.map((role) => <li key={role}>{role}</li>)}
                </ul>
                <a className="spk-linkedin" href={speaker.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${speaker.name} on LinkedIn`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/linkedin-logo.png" alt="" width={48} height={48} />
                </a>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SessionsSection() {
  return (
    <section className="s sessions2" id="sessions" data-t="Sessions">
      <div className="w">
        <Head
          n={7}
          label="Sessions"
          title="Last time on the road"
          accent={["road"]}
          lead="The RTL 2.0 lineup: industry experts across software, security, games and more. The RTL 3.0 lineup will be announced soon."
        />
      </div>
      <SessionsRail />
    </section>
  );
}

export function BandSection() {
  return (
    <section className="s" aria-label="Register">
      <div className="w">
        <RegisterBand />
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="s" id="faq" data-t="FAQ">
      <div className="w">
        <Head n={8} label="FAQ" title="Questions first-years ask" />
        <FaqV2 />
      </div>
    </section>
  );
}
