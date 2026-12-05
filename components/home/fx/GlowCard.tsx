"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Card with a cursor-following spotlight and a reactive glowing border, in the
 * spirit of React Bits "Spotlight Card" + the border glow of "Magic Bento".
 * The pointer position is written to CSS variables, so no re-render happens
 * on mouse move.
 */
export function GlowCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        "group/glow relative isolate transition-[transform,box-shadow] duration-surface-enter ease-surface-enter [--mx:50%] [--my:0%] hover:-translate-y-1 hover:shadow-[0_24px_70px_-20px_rgba(168,85,247,0.55)]",
        className,
      )}
    >
      {children}

      {/* Spotlight wash over the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-surface-enter group-hover/glow:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), rgba(168,85,247,0.16), transparent 45%)",
        }}
      />
      {/* Reactive border: a 1.5px ring lit where the cursor is */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-surface-enter group-hover/glow:opacity-100"
        style={{
          padding: 1.5,
          background:
            "radial-gradient(260px circle at var(--mx) var(--my), rgba(216,180,254,1), rgba(168,85,247,0.7) 30%, transparent 65%)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        }}
      />
    </div>
  );
}
