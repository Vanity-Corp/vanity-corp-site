"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Dashboard, SCREEN_H, SCREEN_W } from "./HubDashboard";
import { HubPhone } from "./HubPhone";

const SPRING = { damping: 24, stiffness: 120, mass: 1 };

/**
 * Laptop mockup in pure CSS: the lid opens as it scrolls into view, the whole
 * device leans toward the pointer, and the screen hosts a live, clickable
 * React dashboard (scaled from its fixed layout size).
 */
function LaptopMockup() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.7);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start end", "start center"] });
  const lidAngle = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 80, 0]);
  const lidSpring = useSpring(lidAngle, { damping: 30, stiffness: 90, mass: 1 });

  const tiltX = useSpring(0, SPRING);
  const tiltY = useSpring(0, SPRING);

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / SCREEN_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduceMotion || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const onLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div className="relative mx-auto w-full max-w-[40rem] px-[5%] pb-8 pt-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] bottom-2 h-12 rounded-[50%] bg-brand-violet/40 blur-2xl"
      />
      <div
        ref={wrapRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative [perspective:1600px]"
      >
        <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}>
          {/* Lid */}
          <motion.div
            style={{ rotateX: lidSpring, transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
            className="relative rounded-t-[1.125rem] border border-white/20 bg-[#0a0a0d] p-[1.8%] pb-[2.4%] shadow-[0_30px_80px_-24px_rgba(124,58,237,0.65)]"
          >
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[0.8%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1d1b24] ring-1 ring-white/15"
            />
            <div
              ref={screenRef}
              className="relative overflow-hidden rounded-[0.375rem] bg-black"
              style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}
            >
              <div
                className="absolute left-0 top-0 origin-top-left"
                style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})` }}
              >
                <Dashboard />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent"
              />
            </div>
          </motion.div>

          {/* Base */}
          <div
            aria-hidden="true"
            className="relative -mx-[5%] h-3.5 rounded-b-[1.375rem] rounded-t-[0.1875rem] border-x border-b border-white/15 bg-gradient-to-b from-[#9a95a8] via-[#5f5a6b] to-[#2a2631] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)]"
          >
            <span className="absolute left-1/2 top-0 h-1.5 w-[18%] -translate-x-1/2 rounded-b-xl bg-gradient-to-b from-[#17151c] to-[#3a3544]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/** Laptop from 640px up; on phones the screen would be unreadable, so a phone-sized demo takes over. */
export function HubLaptop() {
  return (
    <>
      <div className="hidden sm:block">
        <LaptopMockup />
      </div>
      <div className="py-2 sm:hidden">
        <HubPhone />
      </div>
    </>
  );
}
