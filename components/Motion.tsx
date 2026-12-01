"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/fx";

// Page-wide motion, each piece once per element as it comes into view:
//  - [data-reveal] gets .in (headings rise, photos wipe open, columns stagger, the roadmap draws)
//  - [data-count] counts up from 0 to its number
//  - [data-decode] inside a revealed element resolves from random bits into its text, left to right
export default function Motion() {
  useEffect(() => {
    const RM = prefersReducedMotion();
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const counts = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    if (RM) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    document.documentElement.classList.add("motion");
    counts.forEach((el) => (el.textContent = `0${el.dataset.suffix || ""}`));

    const count = (el: HTMLElement) => {
      const to = parseInt(el.dataset.count || "0", 10);
      const suffix = el.dataset.suffix || "";
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1000);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(to * e)}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const decode = (el: HTMLElement) => {
      const text = el.textContent || "";
      const t0 = performance.now();
      const dur = 280 + text.length * 22;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const done = Math.floor(p * text.length);
        let out = text.slice(0, done);
        for (let i = done; i < text.length; i++) out += text[i] === " " ? " " : Math.random() < 0.5 ? "0" : "1";
        el.textContent = out;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          if (el.dataset.count !== undefined) count(el);
          else {
            el.classList.add("in");
            el.querySelectorAll<HTMLElement>("[data-decode]").forEach(decode);
          }
          io.unobserve(el);
        }),
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((e) => io.observe(e));
    counts.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return null;
}
