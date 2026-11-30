"use client";

import { useEffect, useState } from "react";
import { Mark } from "./Brand";
import { MENU_LINKS, NAV_LINKS } from "@/lib/content";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const secs = Array.from(document.querySelectorAll<HTMLElement>("section[data-t]"));
    const up = () => {
      setSolid(window.scrollY > 40);
      let cur = 0;
      secs.forEach((s, i) => {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.45) cur = i;
      });
      setActive(secs[cur] ? `#${secs[cur].id}` : "");
    };
    window.addEventListener("scroll", up, { passive: true });
    up();
    return () => window.removeEventListener("scroll", up);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <nav id="nav" className={solid ? "solid" : undefined}>
        <a href="#hero" className="brand" aria-label="Road to Legacy 3.0 home">
          <Mark />
          <b>RTL3.0</b>
        </a>
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={active === l.href ? "on" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-r">
          <div className="stat">Registration opens soon</div>
          <button className="mb" id="mb" aria-expanded={open} aria-controls="mn" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      <div id="mn" className={open ? "open" : undefined} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {MENU_LINKS.map((l, i) => (
          <a key={l.href} href={l.href}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
