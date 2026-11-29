import { Fire, Logo } from "../Brand";
import { FAQS, PARTNER_GROUPS, SOCIALS, TEAM } from "@/lib/content";

export function Faq() {
  return (
    <section className="s" id="faq" data-t="FAQ">
      <div className="w">
        <div className="kick rv">
          <b>07</b> FAQs
        </div>
        <h2 className="rv">
          Good <Fire style={{ fontSize: "1.04em" }}>questions</Fire>
        </h2>
        <p className="lead rv">Everything you need to know about Road to Legacy.</p>
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q} className="panel rv">
              <summary>
                {f.q}
                <i>+</i>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section className="s" id="partners" data-t="Partners">
      <div className="w">
        <div className="kick">
          <b>08</b> Organizers &amp; ecosystem
        </div>
        <h2>
          Official{" "}
          <span className="collab">
            <b>Collab</b>
            <i>oration</i>
          </span>
        </h2>
        <div className="groups">
          {PARTNER_GROUPS.map((g) => (
            <div key={g.title} className="grp">
              <h4>{g.title}</h4>
              {g.items.map((p) => (
                <div key={p.name + (p.sub ?? "")} className="lg">
                  {p.name}
                  {p.sub && <small>{p.sub}</small>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="s" id="contact" data-t="Contact">
      <div className="w">
        <div className="kick rv">
          <b>09</b> Contact us
        </div>
        <h2 className="rv">
          Stay <Fire style={{ fontSize: "1.04em" }}>connected</Fire>
        </h2>
        <p className="lead rv">Follow IT Legacy for registration news, session announcements and everything RTL 3.0.</p>
        <div className="soc">
          {SOCIALS.map((s) => (
            <a key={s.name} className="panel lift rv" href={s.href} target="_blank" rel="noopener">
              <svg>
                <use href={`#${s.icon}`} />
              </svg>
              <div>
                <b>{s.name}</b>
                <span>{s.handle}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="team">
          {TEAM.map((p) => (
            <div key={p.name} className="panel lift">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.photo && <img src={p.photo} alt="" loading="lazy" />}
              <b>{p.name}</b>
              <span>{p.role}</span>
              <nav>
                {p.email && <a href={`mailto:${p.email}`}>Email</a>}
                {p.linkedin && (
                  <a href={p.linkedin} target="_blank" rel="noopener">
                    LinkedIn
                  </a>
                )}
              </nav>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="fw">
        <Logo />
        <div className="pow">
          Powered by {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logos/ieee-logo-white.png" alt="IEEE" /> and {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logos/LogoXSmall.png" alt="IT Legacy" style={{ height: 26 }} />
        </div>
        <div className="fl">
          <a href="#roadmap">Register</a>
          <a href="#sessions">Sessions</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="copy">
        <span>© 2026 Road to Legacy 3.0. All rights reserved.</span>
        <span>IEEE Student Branch · University of Sri Jayewardenepura</span>
      </div>
    </footer>
  );
}
