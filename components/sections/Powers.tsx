import { Container, SectionHeading, GlassCard } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { powers } from "@/lib/content";

export function Powers() {
  return (
    <section id="producto" className="border-t border-line bg-canvas2">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow={powers.eyebrow} title={powers.heading} className="mb-12" />
        </Reveal>
        <div className="grid gap-[18px] md:grid-cols-3">
          {powers.items.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <GlassCard hover className="h-full p-7">
                <div className="mb-3.5 font-mono text-[13px] text-accent">{p.n}</div>
                <h3 className="mb-2 text-xl font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink2">{p.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
