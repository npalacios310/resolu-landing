import { cn } from "@/lib/utils";

/** Resolu lockup: real gradient chat-bubble icon + wordmark (theme-adaptive ink). */
export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" aria-label="Resolu — inicio" className={cn("flex items-center gap-2.5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" aria-hidden width={24} height={24} className="size-6" />
      <span className="text-[17px] font-semibold tracking-[-0.01em] text-ink">resolu</span>
    </a>
  );
}
