import { Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section className="bg-canvas">
      <Container className="py-14 sm:py-16">
        <Reveal>
          <div className="bg-brand-grad relative overflow-hidden rounded-[24px] px-7 py-12 shadow-[0_30px_70px_-28px_var(--glow)] sm:px-10 sm:py-[54px]">
            <div className="glow-white absolute -right-20 -top-28 size-[360px]" aria-hidden />
            <h2 className="relative mb-9 text-[clamp(26px,3.4vw,38px)] font-bold tracking-[-0.02em] text-white">
              {stats.heading}
            </h2>
            <div className="relative grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
              {stats.items.map((st) => (
                <div key={st.label}>
                  <CountUp
                    value={st.value}
                    className="mb-2 block text-[clamp(34px,5vw,56px)] font-extrabold leading-none tracking-[-0.03em] text-white"
                  />
                  <div className="text-sm leading-[1.5] text-white/85">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
