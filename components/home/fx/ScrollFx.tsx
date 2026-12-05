"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION_OK, ScrollTrigger, gsap } from "@/lib/gsap";

/**
 * Page-level GSAP choreography, driven by data attributes so sections stay
 * server components:
 *  - data-hero-item           intro timeline on load (staggered)
 *  - data-reveal              fade/slide up when entering (batched + staggered)
 *  - data-reveal="scale"      image/panel reveal (clip + scale)
 *  - data-parallax="<number>" scrubbed vertical drift, in yPercent
 * Everything is skipped when the user prefers reduced motion.
 */
export function ScrollFx({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);

    mm.add(REDUCED_MOTION_OK, () => {
      const q = gsap.utils.selector(root);

      // Hero intro
      gsap.from(q("[data-hero-item]"), {
        y: 32,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.09,
        delay: 0.1,
      });

      // Fade-up reveals, batched so cards entering together stagger nicely.
      const fades = q("[data-reveal]:not([data-reveal='scale'])");
      gsap.set(fades, { y: 48, autoAlpha: 0 });
      ScrollTrigger.batch(fades, {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.12, overwrite: true }),
      });

      // Image / panel reveals
      q("[data-reveal='scale']").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 8% 12% 8% round 28px)", scale: 1.06, autoAlpha: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            scale: 1,
            autoAlpha: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      // Parallax drift
      q("[data-parallax]").forEach((el) => {
        const amount = Number(el.getAttribute("data-parallax")) || 10;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return <div ref={scope}>{children}</div>;
}
