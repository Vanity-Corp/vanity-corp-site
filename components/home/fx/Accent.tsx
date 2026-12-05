"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION_OK, gsap } from "@/lib/gsap";

/**
 * Accent text with the hand-drawn violet underline. The stroke draws itself
 * when it scrolls into view and redraws on hover.
 */
export function Accent({ children }: { children: React.ReactNode }) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const hoverRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const mm = gsap.matchMedia();
    mm.add(REDUCED_MOTION_OK, () => {
      gsap.fromTo(
        path,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.1,
          delay: 0.35,
          ease: "power2.inOut",
          scrollTrigger: { trigger: path, start: "top 92%", once: true },
        },
      );
      hoverRef.current = () =>
        gsap.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.out", overwrite: true });
      return () => {
        hoverRef.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <span className="relative whitespace-nowrap italic text-dark-primary" onMouseEnter={() => hoverRef.current?.()}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="absolute -bottom-1.5 left-0 h-2.5 w-full overflow-visible text-brand-glow drop-shadow-[0_0_6px_rgba(168,85,247,0.7)]"
      >
        <path
          ref={pathRef}
          d="M2 9 C 50 3, 120 2, 198 6"
          pathLength={1}
          strokeDasharray={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
