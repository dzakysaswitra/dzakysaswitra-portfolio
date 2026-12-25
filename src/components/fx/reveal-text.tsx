"use client";

import { Fragment } from "react";
import { motion } from "motion/react";

type RevealTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Words rise one by one from behind a mask the first time they scroll into view.
 * `initial` is the same on server and client so hydration matches; reduced
 * motion is handled by <MotionPreferences> (the rise then lands at once).
 */
export function RevealText({ text, className, delay = 0, stagger = 0.055 }: RevealTextProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={`${text}-${i}`}>
          <span className="reveal-word">
            <motion.span
              className="inline-block"
              initial={{ y: "108%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, delay: delay + i * stagger, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
