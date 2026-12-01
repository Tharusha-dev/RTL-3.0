import Link from "next/link";
import { SectionHead } from "./Head";
import { FAQS, PARTNER_GROUPS, SOCIALS, TEAM, WHATSAPP } from "@/lib/content";

export function Faq({ idx = "07" }: { idx?: string }) {
  return (
    <section className="s" id="faq" data-t="FAQ">
      <div className="w faq-wrap">
        <p className="label">
          <b>{idx}</b>FAQ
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

export function Partners({ idx = "08" }: { idx?: string }) {
  return (
    <section className="s" id="partners" data-t="Partners">
      <div className="w">
        <SectionHead idx={idx} label="Partners" title="The organizations behind RTL 3.0" />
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

export function Contact({ idx = "09" }: { idx?: string }) {
  return (
    <section className="s" id="contact" data-t="Contact">
      <div className="w">
        <SectionHead
          idx={idx}
          label="Contact"
          title="Follow IEEE SB USJ for registration news"
          brush="IEEE SB USJ"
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

function FooterSocialIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "i-ig":
      return (
        <svg className="social-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
        </svg>
      );
    case "i-fb":
      return (
        <svg className="social-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "i-yt":
      return (
        <svg className="social-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="M10 9.5v5l4.5-2.5z" />
        </svg>
      );
    case "i-in":
      return (
        <svg className="social-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3" />
        </svg>
      );
    default:
      return (
        <svg className="social-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
          <path d="M9.5 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.5.9 1.2 1.6 2.1 2.1l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.4.4-2.5 0-1.6-.6-3.3-2.3-3.9-3.9-.4-1.1-.3-2 0-2.5Z" />
        </svg>
      );
  }
}

export function Footer({ base = "/" }: { base?: string }) {
  return (
    <footer className="site-footer">
      <div className="w footer-wrap">
        <div className="footer-main">
          <div className="footer-feature">
            <p className="footer-event">
              <span aria-hidden="true">&gt;_</span> Road to Legacy 3.0
            </p>
            <p className="footer-title">Ready for the road ahead?</p>
            <a className="footer-cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Join the delegate group
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="footer-nav" role="navigation" aria-label="Footer">
            <div>
              <h2>Explore</h2>
              <ul>
                <li>
                  <a href={`${base}#about`}>About</a>
                </li>
                <li>
                  <Link href="/register">Register</Link>
                </li>
                <li>
                  <a href={`${base}#roadmap`}>Roadmap</a>
                </li>
                <li>
                  <a href={`${base}#memories`}>Memories</a>
                </li>
                <li>
                  <a href={`${base}#sessions`}>Sessions</a>
                </li>
              </ul>
            </div>

            <div>
              <h2>Community</h2>
              <ul>
                <li>
                  <a href={`${base}#community`}>Collaboration</a>
                </li>
                <li>
                  <a href={`${base}#partners`}>Partners</a>
                </li>
                <li>
                  <a href={`${base}#faq`}>FAQ</a>
                </li>
              </ul>
            </div>

            <div>
              <h2>Contact</h2>
              <ul className="footer-contact" aria-label="Contact channels">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      <FooterSocialIcon icon={s.icon} />
                      <span>{s.name}</span>
                      <span className="footer-ext" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 Road to Legacy 3.0
            <span className="bin-sig" title="Do you speak binary?">
              <span aria-hidden="true">01010010 01010100 01001100</span>
              <i>= RTL</i>
            </span>
          </span>
          <span>IEEE Student Branch, University of Sri Jayewardenepura · Photos from RTL 1.0 &amp; 2.0</span>
        </div>
      </div>
    </footer>
  );
}
