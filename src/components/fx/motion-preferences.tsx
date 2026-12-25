"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Honors the visitor's reduced-motion setting for every motion component:
 * transform animations jump to their end state, opacity fades still run.
 */
export function MotionPreferences({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
