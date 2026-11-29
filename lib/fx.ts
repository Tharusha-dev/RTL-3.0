// Tiny window-event bus so components can trigger the toast and canvas ripples without shared state.

export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("rtl:toast", { detail: message }));
}

export function ripple(x: number, y: number) {
  window.dispatchEvent(new CustomEvent("rtl:ripple", { detail: { x, y } }));
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion:reduce)").matches;
}
