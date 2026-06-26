import { Container, SectionHeading, GlassCard } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { howItWorks } from "@/lib/content";

export function HowItWorks() {
  return (
    <section className="bg-canvas">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow={howItWorks.eyebrow} title={howItWorks.heading} className="mb-12" />
        </Reveal>
        <div className="grid gap-[18px] md:grid-cols-3">
          {howItWorks.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <GlassCard hover className="h-full p-7">
                <div className="mb-4 flex items-center gap-3">
                  <div className="bg-brand-grad grid size-10 place-items-center rounded-[11px] text-[15px] font-bold text-white shadow-[0_8px_20px_-8px_var(--glow)]">
                    {s.n}
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink">{s.title}</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-ink2">{s.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
