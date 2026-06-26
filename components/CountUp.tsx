"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/** Counts the numeric part of a value up from 0 once, when scrolled into view.
 *  Keeps any prefix/suffix (e.g. "<30s", "+48%", "3×", "24/7"). SSR shows the final value. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const hasNum = m !== null;
  const pre = m ? m[1] : "";
  const target = m ? parseInt(m[2], 10) : 0;
  const post = m ? m[3] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(target);

  useEffect(() => {
    // Deps are stable primitives only — never the regex match object.
    if (!hasNum || reduce || !inView) {
      setN(target);
      return;
    }
    let raf = 0;
    let startTs = 0;
    const duration = 1300;
    setN(0);
    const tick = (ts: number) => {
      if (!startTs) startTs = ts;
      const p = Math.min(1, (ts - startTs) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target, hasNum]);

  if (!hasNum) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {pre}
      {n}
      {post}
    </span>
  );
}
