"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** Decorative glow blob that drifts on scroll for depth. Disabled under reduced-motion. */
export function ParallaxGlow({
  className,
  distance = 70,
}: {
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className={cn("glow", className)}
      style={reduce ? undefined : { y }}
    />
  );
}
