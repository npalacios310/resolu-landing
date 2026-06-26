import { Logo } from "@/components/Logo";
import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas2">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-6 pb-10 pt-[54px] sm:px-7 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="mb-3.5" />
          <p className="max-w-[30ch] text-[13px] leading-relaxed text-ink3">{footer.blurb}</p>
        </div>
        {footer.columns.map((col) => (
          <div key={col.title}>
            <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink3">
              {col.title}
            </div>
            <div className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm text-ink2 transition-colors hover:text-ink"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-4 border-t border-line px-6 pb-10 pt-5 sm:px-7">
        <span className="text-xs text-ink3">{footer.copyright}</span>
        <span className="text-xs text-ink3">{footer.tagline}</span>
      </div>
    </footer>
  );
}
