import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1180px] px-6 sm:px-7", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3.5 text-[15px] font-semibold tracking-[-0.005em] text-brand">
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mx-auto max-w-[18ch] text-[clamp(32px,4.6vw,52px)] font-bold leading-[1.04] text-ink">
        {title}
      </h2>
    </div>
  );
}

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  children,
  ariaLabel,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";
  const sizes = {
    md: "px-[18px] py-2.5 text-sm",
    lg: "px-[26px] py-3.5 text-base",
  };
  const variants = {
    primary:
      "bg-brand-grad text-white shadow-[0_16px_38px_-12px_var(--glow)] hover:-translate-y-0.5 hover:shadow-[0_22px_46px_-12px_var(--glow)]",
    ghost: "glass text-ink font-medium hover:-translate-y-0.5",
  };
  const cls = cn(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={cls}>
      {children}
    </button>
  );
}

export function GlassCard({
  className,
  hover = false,
  children,
}: {
  className?: string;
  hover?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "glass rounded-[18px] shadow-immersive",
        hover && "gcard",
        className,
      )}
    >
      {children}
    </div>
  );
}
