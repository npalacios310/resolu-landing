import { trust } from "@/lib/content";

export function Trust() {
  return (
    <section className="border-y border-line bg-canvas2">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-9 gap-y-4 px-6 py-7 sm:px-7">
        <span className="font-mono text-xs tracking-[0.08em] text-ink3">{trust.label}</span>
        {trust.logos.map((l) => (
          <span
            key={l}
            className="text-[17px] font-semibold tracking-[-0.01em] text-ink3 opacity-85"
          >
            {l}
          </span>
        ))}
      </div>
    </section>
  );
}
