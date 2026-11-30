import { Logo } from "../Brand";
import { SectionHead } from "./Head";
import { FAQS, PARTNER_GROUPS, SOCIALS, TEAM } from "@/lib/content";

export function Faq() {
  return (
    <section className="s" id="faq" data-t="FAQ">
      <div className="w faq-wrap">
        <p className="label">
          <b>07</b>FAQ
        </p>
        <div>
          <h2 className="h2">Questions first-years ask</h2>
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <svg viewBox="0 0 16 16" strokeWidth="1.5" aria-hidden="true">
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section className="s" id="partners" data-t="Partners">
      <div className="w">
        <SectionHead idx="08" label="Partners" title="The organizations behind RTL 3.0" />
        <div className="groups">
          {PARTNER_GROUPS.map((g) => (
            <div key={g.title} className="grp" data-reveal>
              <h4>{g.title}</h4>
              {g.items.map((p) =>
                p.logo ? (
                  <div key={p.name} className={`lg${p.badge ? " badge" : ""}`} title={p.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} alt={p.name} loading="lazy" />
                  </div>
                ) : (
                  <div key={p.name} className="lg txt">
                    {p.name}
                  </div>
                )
              )}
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
        <SectionHead
          idx="09"
          label="Contact"
          title="Follow IT Legacy for registration news"
          brush="IT Legacy"
          lead="Session announcements, registration dates and everything RTL 3.0 go out on these channels first."
        />
        <div className="soc">
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener" data-reveal>
              <svg aria-hidden="true">
                <use href={`#${s.icon}`} />
              </svg>
              <div>
                <b>{s.name}</b>
                <span>{s.handle}</span>
              </div>
              <svg className="go" viewBox="0 0 16 16" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 11l6-6M6 5h5v5" />
              </svg>
            </a>
          ))}
        </div>
        {TEAM.length > 0 && (
          <div className="team">
            {TEAM.map((p) => (
              <div key={p.name} className="col">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.photo && <img src={p.photo} alt={p.name} loading="lazy" />}
                <b>{p.name}</b>
                <span>{p.role}</span>
                <div className="links">
                  {p.email && <a href={`mailto:${p.email}`}>Email</a>}
                  {p.linkedin && (
                    <a href={p.linkedin} target="_blank" rel="noopener">
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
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
          Powered by
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logos/usj-ieee-sb-white.png" alt="IEEE Student Branch, University of Sri Jayewardenepura" style={{ height: 30 }} />
          and
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logos/LogoXSmall.png" alt="IT Legacy" style={{ height: 24 }} />
        </div>
        <div className="fl">
          <a href="#roadmap">Register</a>
          <a href="#sessions">Sessions</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="copy">
        <span>© 2026 Road to Legacy 3.0</span>
        <span>Photos from Road to Legacy 1.0 and 2.0</span>
        <span>IEEE Student Branch, University of Sri Jayewardenepura</span>
      </div>
    </footer>
  );
}
