"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";
import { Moon, Sun, Check, CalendarCheck } from "lucide-react";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie"];
const ROWS = ["09:00", "10:30", "12:00", "15:00", "16:30"];

// Fictional example appointments — reveal order = array order (morning → evening).
type Appt = { day: number; row: number; title: string; who: string };
const APPTS: Appt[] = [
  { day: 0, row: 0, title: "Demo de producto", who: "Comercial Pacífico" },
  { day: 2, row: 0, title: "Asesoría comercial", who: "C. Cáceres" },
  { day: 1, row: 1, title: "Visita técnica", who: "Ferretería Andes" },
  { day: 3, row: 1, title: "Seguimiento", who: "F. Garrido" },
  { day: 0, row: 2, title: "Onboarding", who: "Grupo Aurora" },
  { day: 4, row: 2, title: "Cotización en vivo", who: "E. Maldonado" },
  { day: 2, row: 3, title: "Demo de producto", who: "Riego Norte SpA" },
  { day: 1, row: 4, title: "Visita técnica", who: "R. Carrasco" },
  { day: 3, row: 4, title: "Asesoría comercial", who: "Distribuidora Sur" },
];

const HEADING = { eyebrow: "Agendamiento 24/7", title: "La agenda se llena sola." };

function apptAt(row: number, day: number) {
  const i = APPTS.findIndex((a) => a.row === row && a.day === day);
  return i;
}

export function AgendaFill() {
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPinned(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  return pinned ? <PinnedAgenda /> : <StaticAgenda />;
}

/* ------------------------------ Pinned scene ------------------------------ */

function PinnedAgenda() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [prog, setProg] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setProg(v));

  const revealed = Math.min(APPTS.length, Math.floor(prog * (APPTS.length + 1)));
  const totalMin = 22 * 60 + prog * 11 * 60; // 22:00 -> 09:00
  const hh = Math.floor(totalMin / 60) % 24;
  const mm = Math.floor(totalMin % 60);
  const clock = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  const awake = prog > 0.82;

  return (
    <section id="agenda" ref={ref} className="bg-canvas relative h-[420vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* night -> dawn ambient */}
        <div className="glow absolute -left-32 top-10 size-[520px]" style={{ opacity: 1 - prog * 0.7 }} aria-hidden />
        <div
          className="absolute -right-24 bottom-0 size-[460px]"
          style={{
            background: "radial-gradient(circle, rgba(245,158,11,.20), transparent 64%)",
            filter: "blur(40px)",
            opacity: prog,
          }}
          aria-hidden
        />

        <Container className="relative w-full">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-3 text-[15px] font-semibold text-brand">{HEADING.eyebrow}</div>
              <h2 className="max-w-[16ch] text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.04] text-ink">
                {HEADING.title}
              </h2>
            </div>
            {/* clock + team status */}
            <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
              <span
                className="grid size-9 place-items-center rounded-xl"
                style={{ background: awake ? "color-mix(in srgb, var(--gold,#f59e0b) 18%, transparent)" : "color-mix(in srgb, var(--violet) 20%, transparent)" }}
              >
                {awake ? <Sun className="size-[18px] text-amber-400" /> : <Moon className="size-[18px] text-accent" />}
              </span>
              <div>
                <div className="font-mono text-lg font-semibold text-ink">{clock}</div>
                <div className="text-[11px] text-ink2">{awake ? "Tu equipo despierta ☀️" : "Tu equipo duerme 😴"}</div>
              </div>
            </div>
          </div>

          {/* calendar window */}
          <div className="glass overflow-hidden rounded-[22px] shadow-immersive">
            {/* header */}
            <div className="grid grid-cols-[64px_repeat(5,1fr)] border-b border-line">
              <div className="px-3 py-3" />
              {DAYS.map((d) => (
                <div key={d} className="px-3 py-3 text-center text-[13px] font-semibold text-ink">
                  {d}
                </div>
              ))}
            </div>
            {/* rows */}
            {ROWS.map((time, row) => (
              <div key={time} className="grid grid-cols-[64px_repeat(5,1fr)] border-b border-line last:border-b-0">
                <div className="flex items-start justify-end px-2 py-2 font-mono text-[11px] text-ink3">{time}</div>
                {DAYS.map((_, day) => {
                  const idx = apptAt(row, day);
                  const show = idx !== -1 && idx < revealed;
                  return (
                    <div key={day} className="min-h-[64px] border-l border-line p-1.5">
                      {idx !== -1 ? (
                        <motion.div
                          initial={false}
                          animate={show ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 6 }}
                          transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                          className="h-full rounded-[10px] border border-glassb p-2"
                          style={{ background: "linear-gradient(160deg, color-mix(in srgb, var(--indigo) 16%, transparent), color-mix(in srgb, var(--ink) 4%, transparent))" }}
                        >
                          <div className="mb-1 text-[11px] font-semibold leading-tight text-ink">{APPTS[idx].title}</div>
                          <div className="mb-1.5 text-[10px] text-ink2">{APPTS[idx].who}</div>
                          <div className="flex items-center gap-1 text-[9px] font-medium" style={{ color: "var(--green)" }}>
                            <Check className="size-2.5" /> Confirmada · IA
                          </div>
                        </motion.div>
                      ) : (
                        <div className="h-full rounded-[10px] border border-dashed border-line/70" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* counter */}
          <div className="mt-6 flex items-center gap-3">
            <span className="bg-brand-grad grid size-10 place-items-center rounded-xl text-white">
              <CalendarCheck className="size-5" />
            </span>
            <p className="text-[15px] text-ink2">
              <span className="font-mono text-xl font-bold text-ink">{revealed}</span> citas agendadas por la IA mientras nadie miraba.
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}

/* ------------------------------ Static fallback ------------------------------ */

function StaticAgenda() {
  return (
    <section id="agenda" className="bg-canvas">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <div className="mb-8 text-center">
            <div className="mb-3 text-[15px] font-semibold text-brand">{HEADING.eyebrow}</div>
            <h2 className="mx-auto max-w-[16ch] text-[clamp(28px,5vw,40px)] font-bold leading-[1.05] text-ink">
              {HEADING.title}
            </h2>
          </div>
        </Reveal>
        <div className="flex flex-col gap-2.5">
          {APPTS.map((a, i) => (
            <Reveal key={i} delay={Math.min(i * 0.05, 0.3)}>
              <div className="glass flex items-center gap-3 rounded-[14px] p-3.5">
                <div className="flex w-14 shrink-0 flex-col items-center">
                  <span className="text-[11px] font-semibold text-ink">{DAYS[a.day]}</span>
                  <span className="font-mono text-[11px] text-ink3">{ROWS[a.row]}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-semibold text-ink">{a.title}</div>
                  <div className="text-[12px] text-ink2">{a.who}</div>
                </div>
                <span className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium" style={{ background: "color-mix(in srgb, var(--green) 16%, transparent)", color: "var(--green)" }}>
                  <Check className="size-3" /> IA
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="bg-brand-grad grid size-10 place-items-center rounded-xl text-white">
            <CalendarCheck className="size-5" />
          </span>
          <p className="text-[15px] text-ink2">
            <span className="font-mono text-xl font-bold text-ink">{APPTS.length}</span> citas agendadas por la IA mientras nadie miraba.
          </p>
        </div>
      </Container>
    </section>
  );
}
