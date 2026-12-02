import { CONTACTS, telHref } from "@/lib/content";

/** Contact person cards: one per organizer, with call, email and LinkedIn links. Shared by the home page and /contact. */
export default function ContactPeople() {
  return (
    <ul className="cp">
      {CONTACTS.map((p) => (
        <li key={p.email} className="cp-card">
          <div className="cp-top">
            <span className="cp-campus" aria-hidden="true">
              {p.campus}
            </span>
            <span className={`cp-role${p.role === "Chair" ? " chair" : ""}`}>{p.role}</span>
          </div>
          <h3 className="cp-name">{p.name}</h3>
          <p className="cp-uni">{p.university}</p>
          <div className="cp-links">
            <a href={telHref(p.phone)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              <span className="cp-v">
                <span className="sr">Call </span>
                {p.phone}
              </span>
            </a>
            <a href={`mailto:${p.email}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <span className="cp-v">{p.email}</span>
            </a>
            <a href={p.linkedin} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3" />
              </svg>
              <span className="cp-v">LinkedIn profile ↗</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
