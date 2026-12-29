"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Honors the visitor's reduced-motion setting for every animation below it. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Eases content in the first time it scrolls into view. `index` staggers siblings. */
export default function Reveal({
  as = "div",
  index = 0,
  className,
  children,
}: {
  as?: "div" | "li" | "h2" | "p" | "form";
  index?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.09 }}
    >
      {children}
    </Tag>
  );
}
