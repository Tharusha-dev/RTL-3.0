"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "./Brand";
import { MENU_LINKS, NAV_LINKS } from "@/lib/content";

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(!isHome);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setSolid(true);
      setActive("");
      return;
    }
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
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const toHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <>
      <nav id="nav" className={solid ? "solid" : undefined}>
        <Link href={isHome ? "#hero" : "/"} className="brand" aria-label="Road to Legacy 3.0 home">
          <Mark />
          <b>RTL3.0</b>
        </Link>
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={toHref(l.href)} className={isHome && active === l.href ? "on" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-r">
          <Link href="/register" className="stat">
            <span className="dot" aria-hidden="true" />
            Register now
          </Link>
          <button className="mb" id="mb" aria-expanded={open} aria-controls="mn" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      <div id="mn" className={open ? "open" : undefined} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {MENU_LINKS.map((l, i) => (
          <a key={l.href} href={toHref(l.href)}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {l.label}
          </a>
        ))}
        <Link href="/register">
          <span>{String(MENU_LINKS.length + 1).padStart(2, "0")}</span>
          Register
        </Link>
      </div>
    </>
  );
}
