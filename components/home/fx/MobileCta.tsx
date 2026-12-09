"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRIMARY_CTA } from "@/lib/site-nav";

/**
 * Persistent primary action for phones, where the navbar CTA is tucked away in the menu.
 * Shown once the hero is behind the user, hidden again near the footer.
 */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 700;
      setVisible(y > 700 && !nearEnd);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-dark-surface via-dark-surface/80 to-transparent px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-8 transition-[transform,opacity] duration-surface-enter ease-surface-enter motion-reduce:transition-none sm:hidden [html[data-menu-open]_&]:invisible",
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
      )}
    >
      <Link
        href={PRIMARY_CTA.href}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className="pointer-events-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-dark-inverse-surface px-5 py-3 font-body text-label-lg text-dark-inverse-on-surface shadow-[0_12px_32px_rgba(0,0,0,0.5)] active:scale-[0.98]"
      >
        {PRIMARY_CTA.label}
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}
