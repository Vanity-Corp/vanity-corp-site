import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Frosted glass surface used by cards and panels. */
export const glass =
  "border border-white/10 bg-dark-surface-container-low/60 backdrop-blur-xl";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-6", className)}>{children}</div>;
}

export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <p className={cn("font-body text-label-md uppercase tracking-[0.14em] text-dark-primary", className)}>
      {children}
    </p>
  );
}

export function SectionTitle({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <h2
      className={cn(
        "text-balance font-display text-headline-lg-mobile text-dark-on-surface md:text-headline-lg",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** White pill call-to-action. `variant="ghost"` gives the glass secondary style. */
export function PillLink({
  href,
  children,
  variant = "primary",
  icon = true,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  icon?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-body text-label-lg transition duration-state-change ease-state-change",
        variant === "primary"
          ? "bg-dark-inverse-surface text-dark-inverse-on-surface hover:scale-[1.02]"
          : "border border-white/15 bg-white/5 text-dark-on-surface backdrop-blur-xl hover:border-brand-glow/50 hover:bg-white/10",
        className,
      )}
    >
      {children}
      {icon && <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />}
    </Link>
  );
}

/** Accent text with the hand-drawn violet underline from the mockup. */
export function Accent({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative whitespace-nowrap italic text-dark-primary">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="absolute -bottom-1.5 left-0 h-2.5 w-full text-brand-glow"
      >
        <path d="M2 9 C 50 3, 120 2, 198 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}
