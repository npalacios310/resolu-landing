import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { pricing } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="precios" className="border-t border-line bg-canvas2">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow={pricing.eyebrow} title={pricing.heading} className="mb-12" />
        </Reveal>
        <div className="grid items-start gap-[18px] md:grid-cols-3">
          {pricing.plans.map((pl, i) => (
            <Reveal key={pl.name} delay={i * 0.08}>
              <div
                className={cn(
                  "gcard relative h-full rounded-[18px] px-[26px] py-[30px]",
                  pl.featured
                    ? "shadow-immersive"
                    : "glass",
                )}
                style={
                  pl.featured
                    ? {
                        background:
                          "linear-gradient(160deg, color-mix(in srgb, var(--indigo) 22%, transparent), var(--glass))",
                        border: "1.5px solid var(--indigo)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                      }
                    : undefined
                }
              >
                {pl.featured ? (
                  <span className="bg-brand-grad absolute -top-3 left-[26px] rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.05em] text-white">
                    MÁS ELEGIDO
                  </span>
                ) : null}

                <div className={cn("mb-3.5 text-sm font-semibold", pl.featured ? "text-ink" : "text-ink2")}>
                  {pl.name}
                </div>
                <div className="mb-1.5 flex items-baseline gap-1.5">
                  <span className="text-[46px] font-extrabold leading-none tracking-[-0.03em] text-ink">
                    {pl.price}
                  </span>
                  {pl.period ? <span className="text-sm text-ink3">{pl.period}</span> : null}
                </div>
                <p className={cn("mb-[22px] min-h-[38px] text-[13px] leading-[1.5]", pl.featured ? "text-ink2" : "text-ink3")}>
                  {pl.tagline}
                </p>

                <a
                  href="#cta"
                  className={cn(
                    "mb-[22px] block rounded-[10px] py-[11px] text-center text-sm font-semibold transition-all",
                    pl.featured
                      ? "bg-brand-grad text-white hover:-translate-y-0.5"
                      : "border border-glassb text-ink hover:border-brand",
                  )}
                >
                  {pl.cta}
                </a>

                <div className="flex flex-col gap-[11px]">
                  {pl.features.map((f) => (
                    <div key={f} className="flex items-start gap-2.5 text-sm text-ink2">
                      <span className={cn("mt-px flex-none", pl.featured ? "text-accent" : "text-brand")}>✓</span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
