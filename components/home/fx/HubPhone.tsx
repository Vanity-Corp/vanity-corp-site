"use client";

import { useState } from "react";
import { BarChart3, CalendarDays, Check, SquareCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { DAYS, EVENTS, REPORT, SITE_PROGRESS, TO_VALIDATE } from "./HubDashboard";

const TABS = [
  { id: "planning", label: "Planning", icon: CalendarDays },
  { id: "validations", label: "Validations", icon: SquareCheck },
  { id: "reporting", label: "Reporting", icon: BarChart3 },
] as const;
type TabId = (typeof TABS)[number]["id"];

/** Phone-sized version of the Vanity Hub demo, used where the laptop would be too small to read. */
export function HubPhone() {
  const [tab, setTab] = useState<TabId>("planning");
  const [validated, setValidated] = useState<number[]>([]);
  const pending = TO_VALIDATE.length - validated.length;

  return (
    <div className="relative mx-auto w-full max-w-[300px] rounded-[40px] border border-white/20 bg-[#0a0a0d] p-2 shadow-[0_30px_80px_-24px_rgba(124,58,237,0.65)]">
      <div className="relative flex h-[500px] flex-col overflow-hidden rounded-[32px] bg-[#0c0a11] font-body text-[13px] text-dark-on-surface">
        <span aria-hidden="true" className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />

        <header className="flex items-center justify-between px-4 pb-3 pt-9">
          <p className="font-display text-[16px]">
            Vanity Hub<span className="text-brand-glow">.</span>
          </p>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-dark-on-surface-variant">
            Tout le réseau
          </span>
        </header>

        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {tab === "planning" && (
            <div className="flex flex-col gap-3">
              <p className="text-[11px] uppercase tracking-wider text-dark-on-surface-variant">Cette semaine</p>
              {DAYS.map((day, d) => {
                const events = EVENTS.filter((e) => e.day === d);
                if (!events.length) return null;
                return (
                  <div key={day} className="flex gap-3">
                    <span className="w-8 shrink-0 pt-1.5 text-[11px] text-dark-on-surface-variant">{day}</span>
                    <ul className="flex flex-1 flex-col gap-1.5">
                      {events.map((e) => (
                        <li key={e.label} className={cn("rounded-lg px-3 py-2 text-[12px] text-white", e.tone)}>
                          {e.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "validations" && (
            <ul className="flex flex-col gap-2">
              {TO_VALIDATE.map((item) => {
                const done = validated.includes(item.id);
                return (
                  <li key={item.id} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <div className="min-w-0">
                      <p className="truncate text-[12px]">{item.label}</p>
                      <p className="text-[11px] text-dark-on-surface-variant">Demandé par : {item.by}</p>
                    </div>
                    <button
                      type="button"
                      disabled={done}
                      onClick={() => setValidated((v) => [...v, item.id])}
                      className={cn(
                        "inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors",
                        done ? "bg-emerald-500/20 text-emerald-300" : "bg-white text-black hover:bg-white/90",
                      )}
                    >
                      {done ? (
                        <>
                          <Check aria-hidden="true" className="h-3 w-3" />
                          Validé
                        </>
                      ) : (
                        "Valider"
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {tab === "reporting" && (
            <div className="flex flex-col gap-4">
              <div>
                <p className="mb-2 text-[11px] uppercase tracking-wider text-dark-on-surface-variant">Publications</p>
                <div className="flex h-24 items-end gap-1.5">
                  {REPORT.map((v, i) => (
                    <span key={i} className="flex-1 rounded-t-md bg-brand-violet" style={{ height: `${v}%` }} />
                  ))}
                </div>
              </div>
              <ul className="flex flex-col gap-2.5">
                {SITE_PROGRESS.map((s) => (
                  <li key={s.site}>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span>{s.site}</span>
                      <span className="text-dark-on-surface-variant">{s.value}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-brand-glow" style={{ width: `${s.value}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <nav aria-label="Démo Vanity Hub" className="grid grid-cols-3 border-t border-white/10 bg-[#110e18] px-2 py-2">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "relative flex flex-col items-center gap-1 rounded-lg py-1.5 text-[11px] transition-colors",
                tab === id ? "bg-brand-violet/25 text-white" : "text-dark-on-surface-variant",
              )}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              {label}
              {id === "validations" && pending > 0 && (
                <span className="absolute right-3 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-glow px-1 text-[10px] text-white">
                  {pending}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
