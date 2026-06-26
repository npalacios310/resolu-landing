"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from "motion/react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { embudo } from "@/lib/content";
import { cn } from "@/lib/utils";

const chanStyle: Record<string, { background: string; color: string }> = {
  WhatsApp: { background: "color-mix(in srgb, var(--green) 16%, transparent)", color: "var(--green)" },
  Instagram: { background: "color-mix(in srgb, var(--violet) 18%, transparent)", color: "var(--violet)" },
  Messenger: { background: "color-mix(in srgb, #2a86ff 18%, transparent)", color: "#3b8bff" },
};
const cardBg = "color-mix(in srgb, var(--ink) 4%, transparent)";
const countBg = "color-mix(in srgb, var(--ink) 7%, transparent)";

// The traveling lead's journey (fictional example data).
const journey = [
  { label: "Nuevo", note: "Pregunta por un generador 5kW · Messenger", chip: "IA", tone: "var(--green)" },
  { label: "Interesado", note: "Consulta autonomía y precio", chip: "IA", tone: "var(--green)" },
  { label: "Conversando", note: "Cotización enviada · $439.900", chip: "IA", tone: "var(--violet)" },
  { label: "Ganado", note: "Pagó con link de pago ✅", chip: "Ganado", tone: "var(--green)" },
];
const LEAD = { name: "Catalina C.", value: "$439.900" };

export function Embudo() {
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPinned(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  return pinned ? <PinnedFunnel /> : <StaticFunnel />;
}

/* --------------------------- Pinned scroll set-piece -------------------------- */

function PinnedFunnel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(3, Math.max(0, Math.floor(v * 3.999))));
  });

  // Traveling card glides across the 4 column centers.
  const cardLeft = useTransform(
    scrollYProgress,
    [0.05, 0.36, 0.64, 0.95],
    ["12.5%", "37.5%", "62.5%", "87.5%"],
    { clamp: true },
  );
  const railWidth = useTransform(scrollYProgress, [0.05, 0.95], ["8%", "100%"], { clamp: true });
  const stage = journey[active];

  return (
    <section id="embudo" ref={ref} className="bg-field relative h-[320vh] border-b border-line">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="glow absolute -right-40 top-0 size-[560px]" aria-hidden />
        <Container className="relative w-full">
          <div className="mb-8 text-center">
            <div className="mb-3 text-[15px] font-semibold text-brand">{embudo.eyebrow}</div>
            <h2 className="mx-auto max-w-[18ch] text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.04] text-ink">
              {embudo.heading}
            </h2>
          </div>

          {/* progress rail */}
          <div className="relative mx-auto mb-7 max-w-3xl">
            <div className="h-[3px] w-full rounded-full" style={{ background: "var(--line)" }} />
            <motion.div
              className="bg-brand-grad absolute left-0 top-0 h-[3px] rounded-full"
              style={{ width: railWidth }}
            />
            <div className="mt-3 flex justify-between">
              {embudo.columns.map((c, i) => (
                <span
                  key={c.name}
                  className={cn(
                    "text-[11px] font-medium transition-colors duration-300",
                    i <= active ? "text-ink" : "text-ink3",
                  )}
                >
                  {c.name}
                </span>
              ))}
            </div>
          </div>

          {/* board window */}
          <div className="glass relative overflow-hidden rounded-[22px] p-[22px] shadow-immersive">
            <div className="mb-[18px] flex items-center gap-2">
              <span className="size-[11px] rounded-full" style={{ background: "#ff5f57" }} />
              <span className="size-[11px] rounded-full" style={{ background: "#febc2e" }} />
              <span className="size-[11px] rounded-full" style={{ background: "#28c840" }} />
              <span className="ml-2.5 font-mono text-xs text-ink3">{embudo.window}</span>
            </div>

            {/* traveling lead card overlay */}
            <motion.div
              className="pointer-events-none absolute z-20 w-[clamp(180px,21%,260px)] -translate-x-1/2"
              style={{ left: cardLeft, top: 86 }}
            >
              <motion.div
                key={active}
                initial={{ scale: 0.9, opacity: 0, y: 8 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                className="rounded-[14px] border p-3.5 shadow-[0_18px_45px_-12px_var(--glow)]"
                style={{ background: "var(--glass)", backdropFilter: "blur(14px)", borderColor: stage.tone }}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-ink">{LEAD.name}</span>
                  <span
                    className="shrink-0 rounded-full px-[7px] py-0.5 text-[10px]"
                    style={{ background: "color-mix(in srgb, var(--green) 16%, transparent)", color: stage.tone }}
                  >
                    {stage.chip}
                  </span>
                </div>
                <div className="text-[11px] leading-tight text-ink2">{stage.note}</div>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="font-mono text-xs" style={{ color: stage.tone }}>{LEAD.value}</span>
                  <span className="text-[10px] font-semibold text-ink3">{stage.label}</span>
                </div>
              </motion.div>
            </motion.div>

            <Board activeIndex={active} />
          </div>
        </Container>
      </div>
    </section>
  );
}

/* ------------------------------ Static fallback ------------------------------ */

function StaticFunnel() {
  return (
    <section id="embudo" className="bg-field relative overflow-hidden border-b border-line">
      <div className="glow absolute -right-40 -top-28 size-[560px]" aria-hidden />
      <Container className="relative py-20 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow={embudo.eyebrow} title={embudo.heading} className="mb-10" />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass overflow-hidden rounded-[22px] p-4 shadow-immersive sm:p-[22px]">
            <div className="mb-[18px] flex items-center gap-2">
              <span className="size-[11px] rounded-full" style={{ background: "#ff5f57" }} />
              <span className="size-[11px] rounded-full" style={{ background: "#febc2e" }} />
              <span className="size-[11px] rounded-full" style={{ background: "#28c840" }} />
              <span className="ml-2.5 font-mono text-xs text-ink3">{embudo.window}</span>
            </div>
            <Board activeIndex={null} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* --------------------------------- Board ---------------------------------- */

function Board({ activeIndex }: { activeIndex: number | null }) {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {embudo.columns.map((col, i) => {
        const isActive = activeIndex === i;
        return (
          <div
            key={col.name}
            className={cn(
              "rounded-[16px] p-2 transition-all duration-500",
              isActive ? "scale-[1.02]" : "scale-100",
            )}
            style={
              isActive
                ? { background: "color-mix(in srgb, var(--violet) 9%, transparent)", boxShadow: "0 0 0 1px var(--glassb)" }
                : undefined
            }
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-[13px] font-semibold text-ink">{col.name}</span>
              <span className="rounded-full px-2 py-0.5 font-mono text-[11px] text-ink3" style={{ background: countBg }}>
                {col.count}
              </span>
            </div>
            <div className="flex flex-col gap-2.5 lg:min-h-[200px]">
              {col.cards.map((c) => (
                <div key={c.name} className="gcard rounded-[13px] border border-line p-3" style={{ background: cardBg }}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-ink">{c.name}</span>
                    <span className="shrink-0 rounded-full px-[7px] py-0.5 text-[10px]" style={chanStyle[c.chan]}>
                      {c.chan}
                    </span>
                  </div>
                  <div className="text-[11px] leading-[1.45] text-ink2">{c.note}</div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="font-mono text-xs text-wa">{c.value}</span>
                    <span className="text-[10px] text-ink3">{c.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
