"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "./Brand";
import { MENU_LINKS, NAV_LINKS } from "@/lib/content";
import { ripple, toast } from "@/lib/fx";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const clicks = useRef({ n: 0, t: undefined as ReturnType<typeof setTimeout> | undefined });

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

  // Easter egg: click the logo five times quickly.
  const onBrand = () => {
    const c = clicks.current;
    c.n++;
    clearTimeout(c.t);
    c.t = setTimeout(() => (c.n = 0), 900);
    if (c.n >= 5) {
      c.n = 0;
      for (let i = 0; i < 9; i++) setTimeout(() => ripple(Math.random() * window.innerWidth, Math.random() * window.innerHeight), i * 200);
      toast("Legacy mode unlocked. See you at RTL 3.0!");
    }
  };

  return (
    <>
      <nav id="nav" className={solid ? "solid" : undefined}>
        <a href="#hero" className="brand" aria-label="Road to Legacy 3.0 home" onClick={onBrand}>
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
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div className="stat">
            <i className="dot" />
            Registration soon
          </div>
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
