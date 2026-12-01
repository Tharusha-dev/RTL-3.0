"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { toast } from "@/lib/fx";

// "Do you speak binary?" made literal, in two small panels:
//  - Spell it: type anything and watch each letter become a byte
//  - Flip it: switch bits on and off until the byte spells the target letter, R then T then L

const MAX = 12;
const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];
const TARGETS = ["R", "T", "L"];
const bin8 = (n: number) => n.toString(2).padStart(8, "0");
const glyph = (n: number) => (n >= 33 && n <= 126 ? String.fromCharCode(n) : n === 32 ? "space" : "·");

function Spell() {
  const [text, setText] = useState("RTL");
  const bytes = Array.from(text)
    .map((ch) => ({ ch, code: ch.codePointAt(0) ?? 0 }))
    .filter((b) => b.code < 256);

  return (
    <div className="lab-card spot" data-reveal>
      <div className="lab-top">
        <p className="lab-k">
          <b>A</b>Spell it
        </p>
        <p className="lab-hint">One letter, one byte</p>
      </div>
      <label className="lab-in">
        <span className="sr">Type a word to see it in binary</span>
        <span className="lab-prompt" aria-hidden="true">
          &gt;
        </span>
        <input value={text} maxLength={MAX} spellCheck={false} autoComplete="off" placeholder="Type your name" onChange={(e) => setText(e.target.value)} />
        <span className="lab-count" aria-hidden="true">
          {text.length}/{MAX}
        </span>
      </label>
      <ol className="bytes" aria-label={`${text} in binary`}>
        {bytes.length === 0 && <li className="bytes-empty">Type a letter to light up its byte</li>}
        {bytes.map((b, i) => (
          <li key={`${i}-${b.ch}`} className="byte" style={{ "--d": i } as CSSProperties}>
            <span className="byte-ch">{b.ch === " " ? "␣" : b.ch}</span>
            <span className="cells big" aria-hidden="true">
              {Array.from(bin8(b.code)).map((bit, j) => (
                <i key={j} className={bit === "1" ? "on" : undefined} style={{ "--i": j } as CSSProperties} />
              ))}
            </span>
            <span className="byte-bits">{bin8(b.code)}</span>
            <span className="byte-dec">{b.code}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Flip() {
  const [step, setStep] = useState(0);
  const [value, setValue] = useState(0);
  const [won, setWon] = useState(false);
  const pad = useRef<HTMLDivElement>(null);
  const done = step >= TARGETS.length;
  const target = done ? 0 : TARGETS[step].charCodeAt(0);
  const hit = !done && value === target;

  useEffect(() => {
    if (!hit) return;
    const r = pad.current?.getBoundingClientRect();
    if (r) window.dispatchEvent(new CustomEvent("rtl:ripple", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
    const t = setTimeout(() => {
      setValue(0);
      if (step + 1 >= TARGETS.length) {
        setWon(true);
        toast("01010010 01010100 01001100: you speak binary");
      }
      setStep((s) => s + 1);
    }, 900);
    return () => clearTimeout(t);
  }, [hit, step]);

  const restart = () => {
    setStep(0);
    setValue(0);
    setWon(false);
  };

  return (
    <div className={`lab-card spot flip${hit ? " hit" : ""}`} data-reveal style={{ "--d": 1 } as CSSProperties}>
      <div className="lab-top">
        <p className="lab-k">
          <b>B</b>Flip it
        </p>
        <p className="lab-hint">{done ? "All three decoded" : `Letter ${step + 1} of ${TARGETS.length}`}</p>
      </div>

      {won ? (
        <div className="flip-win">
          <p className="flip-big">RTL</p>
          <p>You speak binary. Now come and speak it with the industry.</p>
          <button type="button" className="bt g" onClick={restart}>
            Play again
          </button>
        </div>
      ) : (
        <>
          <div className="flip-goal">
            <div>
              <span className="flip-lbl">Make the letter</span>
              <span className="flip-big">{TARGETS[step]}</span>
            </div>
            <div className="flip-now" aria-live="polite">
              <span className="flip-lbl">Your byte spells</span>
              <span className={`flip-big${hit ? " ok" : ""}`}>{glyph(value)}</span>
              <span className="flip-dec">
                {value} <i>/ {target}</i>
              </span>
            </div>
          </div>
          <div className="flip-pad" ref={pad} role="group" aria-label="Bits, from 128 down to 1">
            {PLACES.map((p) => {
              const on = (value & p) !== 0;
              return (
                <button key={p} type="button" aria-pressed={on} aria-label={`Bit worth ${p}`} onClick={() => !hit && setValue((v) => v ^ p)}>
                  <span className="fb-bit">{on ? 1 : 0}</span>
                  <span className="fb-val">{p}</span>
                </button>
              );
            })}
          </div>
          <p className="flip-foot">
            Each switch is worth the number under it. Add them up to {target}.
          </p>
        </>
      )}
    </div>
  );
}

export default function BinaryLab() {
  return (
    <div className="lab">
      <Spell />
      <Flip />
    </div>
  );
}
