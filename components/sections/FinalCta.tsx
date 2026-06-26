import { Button } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ParallaxGlow } from "@/components/ParallaxGlow";
import { finalCta } from "@/lib/content";

export function FinalCta() {
  return (
    <section id="cta" className="bg-field relative overflow-hidden border-t border-line">
      <ParallaxGlow className="absolute left-1/2 -ml-[310px] -top-64 size-[620px]" distance={60} />
      <div className="relative mx-auto max-w-[760px] px-6 py-24 text-center sm:px-7 sm:py-28">
        <Reveal>
          <h2 className="text-[clamp(38px,5.6vw,68px)] font-bold leading-none tracking-[-0.03em] text-ink">
            {finalCta.titlePre}
            <span className="text-grad">{finalCta.titleGrad}</span>
            {finalCta.titlePost}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-5 max-w-[48ch] text-[18px] leading-relaxed text-ink2 sm:text-[19px]">
            {finalCta.subtitle}
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button href={finalCta.primaryCta.href} size="lg">
              {finalCta.primaryCta.label}
            </Button>
            <Button href={finalCta.secondaryCta.href} size="lg" variant="ghost">
              {finalCta.secondaryCta.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
