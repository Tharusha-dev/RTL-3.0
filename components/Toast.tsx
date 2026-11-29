"use client";

import { useEffect, useState } from "react";

export default function Toast() {
  const [msg, setMsg] = useState("");
  const [on, setOn] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      setOn(true);
      clearTimeout(timer);
      timer = setTimeout(() => setOn(false), 2800);
    };
    window.addEventListener("rtl:toast", show);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("rtl:toast", show);
    };
  }, []);

  return (
    <div id="ts" className={on ? "on" : undefined} role="status">
      {msg}
    </div>
  );
}
