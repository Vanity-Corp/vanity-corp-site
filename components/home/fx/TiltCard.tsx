"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

const SPRING = { damping: 30, stiffness: 120, mass: 1.6 };

/**
 * 3D tilt card in the spirit of React Bits "Tilted Card": the card follows the
 * pointer with spring physics, scales up and shows a moving glare. Children
 * with `style={{ transform: "translateZ(..)" }}` pop out in depth.
 */
export function TiltCard({
  children,
  className,
  innerClassName,
  amplitude = 14,
  scaleOnHover = 1.04,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  amplitude?: number;
  scaleOnHover?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const scale = useSpring(1, SPRING);
  const glareOpacity = useSpring(0, SPRING);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.28), transparent 55%)`;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height;
    rotateX.set((0.5 - py) * amplitude * 2);
    rotateY.set((px - 0.5) * amplitude * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    scale.set(scaleOnHover);
    glareOpacity.set(1);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    glareOpacity.set(0);
  };

  return (
    <div
      ref={ref}
      className={cn("[perspective:900px]", className)}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className={cn("relative h-full w-full will-change-transform", innerClassName)}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glare, opacity: glareOpacity }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
}
