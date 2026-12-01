"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Honour the visitor's reduced-motion setting across every animation on the page.
export default function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
