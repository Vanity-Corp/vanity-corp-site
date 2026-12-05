"use client";

import { useEffect, useRef } from "react";

/**
 * Glass reflections for a `relative` parent: a static sheen, a light streak that
 * sweeps across periodically, and a specular glow that follows the pointer.
 * The parent must set its own border radius; this layer inherits it.
 */
export function GlassShine() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const parent = glow?.parentElement;
    if (!glow || !parent) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = parent.getBoundingClientRect();
      glow.style.setProperty("--gx", `${e.clientX - r.left}px`);
      glow.style.setProperty("--gy", `${e.clientY - r.top}px`);
      glow.style.opacity = "1";
    };
    const onLeave = () => {
      glow.style.opacity = "0";
    };
    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.12] via-white/[0.03] to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-brand-violet/[0.08]" />
      <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-[20deg] animate-glass-sheen bg-gradient-to-r from-transparent via-white/[0.14] to-transparent motion-reduce:hidden" />
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(260px circle at var(--gx, 50%) var(--gy, 0%), rgba(255,255,255,0.16), rgba(168,85,247,0.07) 45%, transparent 70%)",
        }}
      />
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
    </div>
  );
}
