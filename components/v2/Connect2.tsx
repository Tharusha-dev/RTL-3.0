import type { CSSProperties } from "react";
import ContactPeople from "@/components/ContactPeople";
import { LOGO_ROW, PARTNER_GROUPS, SOCIALS } from "@/lib/content";
import { Head } from "./Blocks";
import { Rise } from "./motion/core";

// Partner logos are shown white on the dark tiles; these sources already have white versions.
const WHITE: Record<string, string> = {
  "/assets/partners/aiesec-uom.png": "/assets/partners/aiesec-uom-white.png",
  "/assets/partners/ieee-yp-sl.png": "/assets/partners/ieee-yp-sl-white.png",
  "/assets/partners/uok-ieee-sb.png": "/assets/partners/uok-ieee-sb-white.png",
  "/assets/partners/acm-ucsc.svg": "/assets/partners/acm-ucsc-white.svg",
};

// Logos with an opaque background can't be whitened; they sit on a light chip instead.
const SOLID = new Set(["/assets/partners/yp-foundation.png"]);

/** The partner strip under the hero: every logo in white, drifting slowly past, fading in and out at the edges. */
export function LogoStrip() {
  const row = LOGO_ROW.map((l) => (
    <li key={l.src}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={l.src} alt={l.alt} className={[l.raw && "raw", l.tall && "tall"].filter(Boolean).join(" ") || undefined} />
    </li>
  ));
  return (
    <div className="lstrip">
      <p className="lstrip-k">Organized with</p>
      <div className="lstrip-view">
        <ul className="lstrip-track">
          {row}
          {LOGO_ROW.map((l) => (
            <li key={`${l.src}-2`} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt="" className={[l.raw && "raw", l.tall && "tall"].filter(Boolean).join(" ") || undefined} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PartnersV2() {
  return (
    <section className="s" id="partners" data-t="Partners">
      <div className="w">
        <Head n={9} label="Partners" title="The organizations behind RTL 3.0" />
        <div className="pt">
          {PARTNER_GROUPS.map((g, gi) => (
            <Rise key={g.title} className="pt-row" delay={gi * 0.06}>
              <h3 className="pt-k">{g.title}</h3>
              <div className="pt-tiles">
                {g.items.map((p) => (
                  <div key={p.name} className={`pt-t spot${p.badge && !WHITE[p.logo || ""] ? " badge" : ""}`} title={p.name}>
                    {p.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={WHITE[p.logo] || p.logo} alt={p.name} loading="lazy" className={WHITE[p.logo] ? "raw" : SOLID.has(p.logo) ? "solid" : undefined} />
                    ) : (
                      <span>{p.name}</span>
                    )}
                  </div>
                ))}
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactV2() {
  return (
    <section className="s" id="contact" data-t="Contact">
      <div className="w">
        <Head
          n={10}
          label="Contact"
          title="Talk to the people running RTL 3.0"
          accent={["RTL", "3.0"]}
          lead="Questions about registration or the day itself? Call, email or message any of our contact persons."
        />
        <Rise y={16}>
          <ContactPeople />
        </Rise>
        <div className="cp-sub">
          <h3>Follow IEEE SB USJ for registration news</h3>
          <p>Session announcements and registration dates go out here first.</p>
        </div>
        <ul className="ct">
          {SOCIALS.map((s, i) => (
            <Rise as="li" key={s.name} delay={i * 0.05} y={16}>
              <a href={s.href} target="_blank" rel="noopener" style={{ "--i": i } as CSSProperties}>
                <span className="ct-n">{(i + 1).toString(2).padStart(3, "0")}</span>
                <span className="ct-name">{s.name}</span>
                <span className="ct-h">{s.handle}</span>
                <svg className="ct-go" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M5 11l6-6M6 5h5v5" />
                </svg>
              </a>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  );
}
