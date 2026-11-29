"use client";

import { useEffect, useRef } from "react";

// Scroll progress bar, the darkening veil over the city, and reveal-on-scroll for every .rv element.
export default function ScrollFx() {
  const pg = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));

    const up = () => {
      const h = document.documentElement;
      const p = window.scrollY / Math.max(1, h.scrollHeight - window.innerHeight);
      if (pg.current) pg.current.style.transform = `scaleX(${p})`;
      if (veil.current) veil.current.style.opacity = Math.min(1, window.scrollY / (window.innerHeight * 0.8)).toFixed(3);
    };
    window.addEventListener("scroll", up, { passive: true });
    up();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", up);
    };
  }, []);

  return (
    <>
      <div id="pg" ref={pg} />
      <div id="veil" ref={veil} />
    </>
  );
}
