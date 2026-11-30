// Tiny window-event bus so components can trigger the toast without shared state.

export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("rtl:toast", { detail: message }));
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion:reduce)").matches;
}
