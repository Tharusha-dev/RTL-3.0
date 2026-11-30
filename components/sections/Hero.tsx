import HeroFlyers from "../HeroFlyers";
import RegisterButton from "../RegisterButton";
import { LOGO_ROW, WHATSAPP } from "@/lib/content";

// Each headline word rises out of its own mask once the loader lifts.
function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="wm-mask">
          <span style={{ transitionDelay: `${(from + i) * 60}ms` }}>{w}</span>
        </span>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section id="hero" data-t="Home">
      <div className="hero-in">
        <div className="hero-copy">
          <p className="label rise">Organised by the IEEE Student Branch of USJ</p>
          <h1 className="title" aria-label="Road to Legacy 3.0">
            <span aria-hidden="true">
              <Words text="Road to Legacy" />
              <span className="wm-mask acc">
                <span style={{ transitionDelay: "180ms" }}>3.0</span>
              </span>
            </span>
          </h1>
          <p className="lead hero-sub rise">
            A career guidance and knowledge-sharing event that helps undergraduates explore career paths and prepare for their future in the IT
            industry
          </p>
          <div className="cta rise">
            <RegisterButton />
            <a className="bt g" href={WHATSAPP} target="_blank" rel="noopener">
              Join the delegate group
              <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          <div className="meta rise">
            <div>
              Organizing committee<b>Applications closed</b>
            </div>
            <div>
              Delegate registration<b>Opens soon</b>
            </div>
            <div>
              In collaboration with<b>AIESEC UoM, ACM UCSC and IEEE SB UoK</b>
            </div>
          </div>
        </div>
        <div className="hero-art rise">
          <HeroFlyers />
        </div>
      </div>
    </section>
  );
}

export function LogoRow() {
  return (
    <div className="logos">
      <div className="w">
        <p className="label">Organized with</p>
        <ul>
          {LOGO_ROW.map((l) => (
            <li key={l.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.alt} className={[l.raw && "raw", l.tall && "tall", l.big && "big"].filter(Boolean).join(" ") || undefined} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
