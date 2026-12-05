"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { glass } from "../primitives";

/**
 * Single-open accordion with a smooth height animation (grid 0fr → 1fr) plus a
 * fade/slide of the answer. Answers stay in the DOM so they remain indexable.
 */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div
            key={f.q}
            data-reveal
            className={cn(
              "rounded-card transition-[border-color,background-color,box-shadow] duration-500",
              glass,
              isOpen && "border-brand-glow/50 bg-dark-surface-container/70 shadow-[0_12px_40px_-16px_rgba(168,85,247,0.5)]",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-body text-label-lg text-dark-on-surface"
              >
                {f.q}
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen
                      ? "rotate-[135deg] border-brand-glow bg-brand-violet text-white"
                      : "border-white/15 text-dark-primary",
                  )}
                >
                  <Plus aria-hidden="true" className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={cn(
                    "mx-5 border-t border-white/10 pb-5 pt-3 font-body text-body-md text-dark-on-surface-variant transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "translate-y-0 opacity-100 delay-100" : "-translate-y-2 opacity-0",
                  )}
                >
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
