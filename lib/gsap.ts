// Single GSAP entry point: registers ScrollTrigger once, client side only.
// Follows the official GreenSock skills (greensock/gsap-skills): GSAP runs only
// inside effects, always scoped with gsap.context()/matchMedia and reverted on
// cleanup.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const REDUCED_MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger };
