import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Frosted glass surface used by cards and panels. */
export const glass =
  "border border-white/10 bg-dark-surface-container-low/60 backdrop-blur-xl";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-page px-6", className)}>{children}</div>;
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
        "text-balance font-display text-headline-lg-mobile text-dark-on-surface md:text-headline-lg min-[2200px]:text-[3rem] min-[2200px]:leading-[1.12]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Dark round chip with a right arrow, used at the trailing edge of primary buttons. */
export function ArrowChip({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dark-surface text-white transition-transform duration-state-change group-hover/pill:translate-x-0.5",
        className,
      )}
    >
      <ArrowRight aria-hidden="true" className="h-5 w-5" />
    </span>
  );
}

/**
 * Call-to-action pill. Primary = light pill with a dark round arrow chip on the right;
 * `variant="ghost"` gives the glass secondary style.
 */
export function PillLink({
  href,
  children,
  variant = "primary",
  icon = true,
  mobileIcon = true,
  arrow = variant === "primary" ? "circle" : "default",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  icon?: boolean;
  /** Set to false to hide the arrow chip below the sm breakpoint (compact buttons). */
  mobileIcon?: boolean;
  arrow?: "default" | "circle";
  className?: string;
}) {
  const circle = arrow === "circle" && icon;
  return (
    <Link
      href={href}
      className={cn(
        "group/pill inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 font-body text-label-lg transition duration-state-change ease-state-change",
        variant === "primary"
          ? cn("text-dark-inverse-on-surface hover:scale-[1.02]", circle ? "bg-[#F0F0F0]" : "bg-dark-inverse-surface")
          : "border border-white/15 bg-white/5 text-dark-on-surface backdrop-blur-xl hover:border-brand-glow/50 hover:bg-white/10",
        circle &&
          (mobileIcon
            ? "justify-between gap-4 py-1.5 pl-6 pr-1.5"
            : "sm:justify-between sm:gap-4 sm:py-1.5 sm:pl-6 sm:pr-1.5"),
        className,
      )}
    >
      {children}
      {circle ? (
        <ArrowChip className={mobileIcon ? undefined : "hidden sm:flex"} />
      ) : (
        icon && (
          <ArrowUpRight aria-hidden="true" className={cn("h-4 w-4 shrink-0", !mobileIcon && "hidden sm:block")} />
        )
      )}
    </Link>
  );
}

/** Accent text with the animated hand-drawn underline (client component). */
export { Accent } from "./fx/Accent";
