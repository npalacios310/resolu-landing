"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line"
      style={{
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        background: "color-mix(in srgb, var(--bg) 70%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-5 px-6 py-3.5 sm:px-7">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink2 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Button href={nav.cta.href} className="hidden sm:inline-flex">
            {nav.cta.label}
          </Button>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="glass grid size-[34px] place-items-center rounded-[9px] text-ink lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-line transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0",
        )}
        style={{ background: "color-mix(in srgb, var(--bg) 92%, transparent)" }}
      >
        <div className="mx-auto flex max-w-[1180px] flex-col gap-1 px-6 py-4 sm:px-7">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink2 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <Button href={nav.cta.href} className="mt-2 w-full" onClick={() => setOpen(false)}>
            {nav.cta.label}
          </Button>
        </div>
      </div>
    </header>
  );
}
