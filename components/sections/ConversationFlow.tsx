"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";
import { animate, createDrawable, onScroll } from "animejs";
import { Megaphone, MessageCircle, CreditCard, LifeBuoy, CalendarCheck, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type Msg = { from: "user" | "agent"; text: string };
type Artifact = { kind: string; title: string; sub: string; value?: string; state?: string };
type Stage = { key: string; label: string; icon: LucideIcon; msgs: Msg[]; artifact?: Artifact };

// Fictional example data — illustrative, not real customer data.
const STAGES: Stage[] = [
  {
    key: "ads",
    label: "Llega desde un anuncio",
    icon: Megaphone,
    msgs: [{ from: "user", text: "Hola, vi su anuncio del generador 👀" }],
    artifact: { kind: "ads", title: "Click-to-WhatsApp", sub: "Campaña Verano · Meta", state: "Atribuido" },
  },
  {
    key: "qualify",
    label: "La IA conversa y califica",
    icon: MessageCircle,
    msgs: [
      { from: "agent", text: "¡Hola! ¿Lo usarás en casa o en obra? ¿Tienes un presupuesto en mente?" },
      { from: "user", text: "Para la casa, hasta 500 mil" },
    ],
  },
  {
    key: "pay",
    label: "Cotiza y cierra la venta",
    icon: CreditCard,
    msgs: [
      { from: "agent", text: "Te recomiendo el generador 5kW: $439.900. Te dejo el link de pago 🔗" },
      { from: "user", text: "Listo, ya pagué ✅" },
    ],
    artifact: { kind: "order", title: "Pedido #A-1042", sub: "Generador 5kW", value: "$439.900", state: "Pagado" },
  },
  {
    key: "support",
    label: "Resuelve la postventa",
    icon: LifeBuoy,
    msgs: [
      { from: "user", text: "¡Llegó! ¿cómo lo configuro?" },
      { from: "agent", text: "Te guío paso a paso 👇 y te dejo el manual en PDF" },
    ],
    artifact: { kind: "ticket", title: "Ticket #TK-318", sub: "Configuración del equipo", state: "Resuelto por IA" },
  },
  {
    key: "agenda",
    label: "Agenda la visita técnica",
    icon: CalendarCheck,
    msgs: [
      { from: "agent", text: "¿Quieres una visita técnica? Te agendo el martes 11:00 📅" },
      { from: "user", text: "Perfecto, confirmado" },
    ],
    artifact: { kind: "cita", title: "Visita técnica", sub: "Martes 11:00 hrs", state: "Confirmada" },
  },
];

const HEADING = { eyebrow: "Un agente, todo el negocio", title: "Una conversación. De principio a fin." };

export function ConversationFlow() {
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPinned(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  return pinned ? <PinnedFlow /> : <StaticFlow />;
}

/* ------------------------------ Pinned scene ------------------------------ */

function PinnedFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STAGES.length - 1, Math.max(0, Math.floor(v * (STAGES.length - 0.001)))));
  });

  // anime.js: draw the connecting thread as the section scrolls.
  useEffect(() => {
    const path = pathRef.current;
    const section = ref.current;
    if (!path || !section) return;
    const drawables = createDrawable(path);
    const anim = animate(drawables, {
      draw: ["0 0", "0 1"],
      ease: "linear",
      autoplay: onScroll({ target: section, sync: true, enter: "top top", leave: "bottom bottom" }),
    });
    return () => {
      anim.revert();
    };
  }, []);

  const shownMsgs = STAGES.slice(0, active + 1).flatMap((s) => s.msgs);
  const artifact = STAGES[active].artifact;

  return (
    <section id="recorrido" ref={ref} className="bg-canvas relative h-[460vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="glow absolute -left-40 top-10 size-[480px]" aria-hidden />
        <Container className="relative w-full">
          <div className="mb-10 text-center">
            <div className="mb-3 text-[15px] font-semibold text-brand">{HEADING.eyebrow}</div>
            <h2 className="mx-auto max-w-[20ch] text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.04] text-ink">
              {HEADING.title}
            </h2>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            {/* Stepper */}
            <ol className="relative ml-2">
              {/* anime.js draw-on-scroll thread (behind the nodes) */}
              <svg
                className="pointer-events-none absolute inset-y-4 left-0 w-10"
                viewBox="0 0 40 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="thread" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="var(--indigo)" />
                    <stop offset="1" stopColor="var(--violet)" />
                  </linearGradient>
                </defs>
                <path d="M20 0 V100" fill="none" stroke="var(--line)" strokeWidth="2" />
                <path
                  ref={pathRef}
                  d="M20 0 V100"
                  fill="none"
                  stroke="url(#thread)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 6px var(--glow))" }}
                />
              </svg>
              {STAGES.map((s, i) => {
                const on = i <= active;
                const Icon = s.icon;
                return (
                  <li key={s.key} className="relative flex items-center gap-4 py-3.5">
                    <span
                      className={cn(
                        "z-10 grid size-10 shrink-0 place-items-center rounded-xl border transition-all duration-300",
                        on ? "bg-brand-grad border-transparent text-white" : "text-ink3",
                      )}
                      style={!on ? { background: "var(--glass)", borderColor: "var(--glassb)" } : undefined}
                    >
                      <Icon className="size-[18px]" />
                    </span>
                    <span className={cn("text-[15px] font-medium transition-colors duration-300", on ? "text-ink" : "text-ink3")}>
                      {s.label}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Phone + artifact */}
            <div className="relative mx-auto w-full max-w-sm">
              <Phone msgs={shownMsgs} />
              <ArtifactCard artifact={artifact} stageKey={STAGES[active].key} />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

function Phone({ msgs }: { msgs: Msg[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [msgs.length]);
  return (
    <div className="glass overflow-hidden rounded-[26px] shadow-immersive">
      <div className="flex items-center gap-2.5 bg-brand-grad px-4 py-3.5 text-white">
        <div className="grid size-8 place-items-center rounded-full bg-white/20 text-sm">✦</div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Agente Resolu</p>
          <p className="text-[11px] text-white/80">● en línea</p>
        </div>
        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px]">WhatsApp</span>
      </div>
      <div ref={scroller} className="flex h-[330px] flex-col gap-2 overflow-hidden px-3.5 py-4" style={{ background: "color-mix(in srgb, var(--ink) 4%, transparent)" }}>
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "max-w-[84%] px-3.5 py-2.5 text-[13px] leading-snug",
              m.from === "agent" ? "self-end rounded-[14px_14px_4px_14px] bg-[#d9fdd3] text-slate-800" : "self-start rounded-[14px_14px_14px_4px] text-ink2",
            )}
            style={m.from === "user" ? { background: "color-mix(in srgb, var(--ink) 8%, transparent)" } : undefined}
          >
            {m.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ArtifactCard({ artifact, stageKey }: { artifact?: Artifact; stageKey: string }) {
  if (!artifact) return null;
  return (
    <motion.div
      key={stageKey}
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
      className="glass absolute -bottom-6 -right-4 w-60 rounded-[16px] p-4 shadow-immersive sm:-right-10"
    >
      <div className="mb-1 font-mono text-[10px] tracking-[0.1em] text-ink3">{artifact.title.toUpperCase()}</div>
      <div className="text-[14px] font-semibold text-ink">{artifact.sub}</div>
      <div className="mt-2.5 flex items-center justify-between">
        {artifact.value ? (
          <span className="font-mono text-sm text-wa">{artifact.value}</span>
        ) : (
          <span />
        )}
        <span className="rounded-full px-2.5 py-1 text-[10px] font-medium" style={{ background: "color-mix(in srgb, var(--green) 16%, transparent)", color: "var(--green)" }}>
          {artifact.state}
        </span>
      </div>
    </motion.div>
  );
}

/* ------------------------------ Static fallback ------------------------------ */

function StaticFlow() {
  return (
    <section id="recorrido" className="bg-canvas">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <div className="mb-10 text-center">
            <div className="mb-3 text-[15px] font-semibold text-brand">{HEADING.eyebrow}</div>
            <h2 className="mx-auto max-w-[20ch] text-[clamp(28px,5vw,40px)] font-bold leading-[1.05] text-ink">{HEADING.title}</h2>
          </div>
        </Reveal>
        <div className="flex flex-col gap-4">
          {STAGES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.key} delay={i * 0.06}>
                <div className="glass rounded-[18px] p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="bg-brand-grad grid size-9 shrink-0 place-items-center rounded-xl text-white">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="text-[15px] font-semibold text-ink">{s.label}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {s.msgs.map((m, j) => (
                      <div
                        key={j}
                        className={cn(
                          "max-w-[88%] px-3.5 py-2.5 text-[13px] leading-snug",
                          m.from === "agent" ? "self-end rounded-[14px_14px_4px_14px] bg-[#d9fdd3] text-slate-800" : "self-start rounded-[14px_14px_14px_4px] text-ink2",
                        )}
                        style={m.from === "user" ? { background: "color-mix(in srgb, var(--ink) 8%, transparent)" } : undefined}
                      >
                        {m.text}
                      </div>
                    ))}
                  </div>
                  {s.artifact ? (
                    <div className="mt-3 flex items-center justify-between rounded-[12px] border border-line px-3 py-2" style={{ background: "color-mix(in srgb, var(--ink) 4%, transparent)" }}>
                      <span className="text-[12px] font-medium text-ink">{s.artifact.sub}</span>
                      <span className="rounded-full px-2.5 py-1 text-[10px] font-medium" style={{ background: "color-mix(in srgb, var(--green) 16%, transparent)", color: "var(--green)" }}>
                        {s.artifact.state}
                      </span>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
