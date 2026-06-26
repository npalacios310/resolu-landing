import { Container, Button } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ParallaxGlow } from "@/components/ParallaxGlow";
import { hero } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="top" className="bg-field relative overflow-hidden">
      {/* glow blobs (parallax) */}
      <ParallaxGlow className="absolute -right-44 -top-56 size-[620px]" distance={80} />
      <ParallaxGlow className="absolute -left-40 -bottom-48 size-[420px]" distance={-60} />


      <Container className="relative grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:gap-10 lg:py-28">
        {/* Copy */}
        <div className="min-w-0">
          <Reveal>
            <h1 className="text-[clamp(42px,6.6vw,82px)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
              {hero.titlePre}
              <span className="text-grad">{hero.titleGrad}</span>
              {hero.titlePost}
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-ink2 sm:text-[19px]">
              {hero.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href={hero.primaryCta.href} size="lg">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} size="lg" variant="ghost">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Layered floating cards */}
        <Reveal delay={0.15} className="relative mx-auto w-full max-w-md lg:mx-0 lg:min-h-[400px] lg:max-w-none">
          {/* Chat card */}
          <div className="glass fl rounded-[20px] p-[18px] shadow-immersive lg:absolute lg:right-0 lg:top-0 lg:w-[84%]">
            <div className="mb-3.5 flex items-center gap-2.5 border-b border-line pb-3.5">
              <div className="grid size-[34px] place-items-center rounded-full bg-wa text-[15px] text-white">✓</div>
              <div>
                <div className="text-sm font-semibold text-ink">{hero.chat.agent}</div>
                <div className="text-[11px] text-wa">● {hero.chat.status}</div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {hero.chat.messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[86%] px-3 py-2.5 text-[13px] leading-snug",
                    m.from === "agent"
                      ? "self-end rounded-[12px_12px_3px_12px] bg-wa text-white"
                      : "self-start rounded-[12px_12px_12px_3px] text-ink2",
                  )}
                  style={m.from === "user" ? { background: "color-mix(in srgb, var(--ink) 8%, transparent)" } : undefined}
                >
                  {m.text}
                </div>
              ))}
            </div>
          </div>

          {/* Lead card */}
          <div className="glass fl2 mt-4 rounded-[16px] p-4 shadow-immersive lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[62%]">
            <div className="mb-2.5 font-mono text-[10px] tracking-[0.1em] text-ink3">{hero.lead.label}</div>
            <div className="text-[15px] font-semibold text-ink">{hero.lead.name}</div>
            <div className="mb-2.5 text-xs text-ink2">{hero.lead.note}</div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[15px] font-medium text-wa">{hero.lead.value}</span>
              <span className="bg-brand-grad rounded-full px-2.5 py-1 text-[10px] text-white">{hero.lead.pill}</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
