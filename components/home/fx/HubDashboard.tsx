"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Clapperboard,
  Images,
  SquareCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------------- */
/* Fictional demo data — illustrative only, not real client figures.          */
/* ------------------------------------------------------------------------- */

export const SITES = ["Tout le réseau", "Massy", "Évry", "Paris 15", "Lyon"] as const;

const TABS = [
  { id: "planning", label: "Planning", icon: CalendarDays },
  { id: "tournages", label: "Tournages", icon: Clapperboard },
  { id: "contenus", label: "Contenus", icon: Images },
  { id: "validations", label: "Validations", icon: SquareCheck },
  { id: "sites", label: "Établissements", icon: Building2 },
  { id: "reporting", label: "Reporting", icon: BarChart3 },
] as const;
type TabId = (typeof TABS)[number]["id"];

export const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven"];
export const EVENTS = [
  { day: 0, start: 0, span: 2, label: "Tournage Massy", tone: "bg-brand-violet" },
  { day: 1, start: 1, span: 1, label: "Post Instagram", tone: "bg-fuchsia-500/80" },
  { day: 2, start: 0, span: 3, label: "Interview directeur", tone: "bg-brand-glow" },
  { day: 3, start: 2, span: 1, label: "Reel Évry", tone: "bg-fuchsia-500/80" },
  { day: 4, start: 0, span: 2, label: "Shooting Paris 15", tone: "bg-brand-violet" },
  { day: 1, start: 3, span: 1, label: "Newsletter", tone: "bg-sky-500/70" },
  { day: 3, start: 0, span: 1, label: "Brief siège", tone: "bg-sky-500/70" },
];

const SHOOTS = [
  { site: "Massy", what: "Interview + B-roll", date: "Lun 09:00", status: "Livré" },
  { site: "Évry", what: "Reel ouverture", date: "Mar 14:00", status: "Montage" },
  { site: "Paris 15", what: "Shooting équipe", date: "Ven 10:00", status: "Planifié" },
  { site: "Lyon", what: "Événement client", date: "Sam 18:00", status: "Planifié" },
];

const CONTENTS = [
  { img: "/img/gallery (9).webp", type: "Reel", site: "Massy" },
  { img: "/img/gallery (10).webp", type: "Post", site: "Évry" },
  { img: "/img/Production.webp", type: "Story", site: "Paris 15" },
  { img: "/img/gallery (7).webp", type: "Vidéo", site: "Lyon" },
  { img: "/img/gallery (8).webp", type: "Reel", site: "Évry" },
  { img: "/img/image.webp", type: "Post", site: "Massy" },
];

export const TO_VALIDATE = [
  { id: 1, label: "Reel ouverture — Évry", by: "Siège" },
  { id: 2, label: "Affiche promo — Massy", by: "Direction" },
  { id: 3, label: "Interview — Paris 15", by: "Siège" },
  { id: 4, label: "Story événement — Lyon", by: "Responsable site" },
];

export const SITE_PROGRESS = [
  { site: "Massy", value: 92 },
  { site: "Évry", value: 74 },
  { site: "Paris 15", value: 58 },
  { site: "Lyon", value: 81 },
];

export const REPORT = [42, 58, 51, 77, 64, 88, 96];

/* ------------------------------------------------------------------------- */

function StatusPill({ status }: { status: string }) {
  const tone =
    status === "Livré"
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
      : status === "Montage"
        ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
        : "bg-brand-violet/20 text-violet-200 border-brand-violet/40";
  return <span className={cn("rounded-full border px-2.5 py-0.5 text-[11px]", tone)}>{status}</span>;
}

export function Dashboard() {
  const [tab, setTab] = useState<TabId>("planning");
  const [site, setSite] = useState(0);
  const [siteOpen, setSiteOpen] = useState(false);
  const [validated, setValidated] = useState<number[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<number | null>(2);

  const pending = TO_VALIDATE.length - validated.length;

  return (
    <div className="flex h-full w-full bg-[#0c0a11] font-body text-[13px] text-dark-on-surface">
      {/* Sidebar */}
      <aside className="flex w-[170px] shrink-0 flex-col gap-1 border-r border-white/10 bg-[#110e18] p-3">
        <p className="mb-3 px-2 pt-1 font-display text-[17px]">
          Vanity Hub<span className="text-brand-glow">.</span>
        </p>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
              tab === id ? "bg-brand-violet/25 text-white" : "text-dark-on-surface-variant hover:bg-white/5",
            )}
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            {label}
            {id === "validations" && pending > 0 && (
              <span className="ml-auto rounded-full bg-brand-glow px-1.5 text-[10px] text-white">{pending}</span>
            )}
          </button>
        ))}
        <div className="mt-auto rounded-lg border border-white/10 bg-white/5 p-2.5 text-[11px] text-dark-on-surface-variant">
          Démo interactive — données fictives
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <p className="font-display text-[16px]">{TABS.find((t) => t.id === tab)?.label}</p>
          <div className="relative">
            <button
              type="button"
              onClick={() => setSiteOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[12px] hover:border-brand-glow/50"
            >
              <Building2 aria-hidden="true" className="h-3.5 w-3.5 text-dark-primary" />
              {SITES[site]}
              <ChevronDown aria-hidden="true" className={cn("h-3.5 w-3.5 transition-transform", siteOpen && "rotate-180")} />
            </button>
            {siteOpen && (
              <ul className="absolute right-0 top-full z-10 mt-1 w-40 overflow-hidden rounded-lg border border-white/10 bg-[#1a1622] py-1 shadow-xl">
                {SITES.map((s, i) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => {
                        setSite(i);
                        setSiteOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between px-3 py-1.5 text-left text-[12px] hover:bg-white/5",
                        i === site && "text-dark-primary",
                      )}
                    >
                      {s}
                      {i === site && <Check aria-hidden="true" className="h-3.5 w-3.5" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>

        <div key={tab} className="min-h-0 flex-1 animate-in fade-in slide-in-from-bottom-1 overflow-hidden p-4 duration-300">
          {tab === "planning" && (
            <div className="flex h-full flex-col gap-3">
              <div className="grid flex-1 grid-cols-5 gap-2">
                {DAYS.map((d, di) => (
                  <div key={d} className="flex flex-col gap-1.5 rounded-lg bg-white/[0.03] p-1.5">
                    <span className="px-1 text-[11px] text-dark-outline">{d}</span>
                    <div className="grid flex-1 grid-rows-4 gap-1.5">
                      {EVENTS.map((ev, ei) =>
                        ev.day === di ? (
                          <button
                            key={ei}
                            type="button"
                            onClick={() => setSelectedEvent(ei)}
                            style={{ gridRow: `${ev.start + 1} / span ${ev.span}` }}
                            className={cn(
                              "rounded-md px-1.5 py-1 text-left text-[10.5px] leading-tight text-white transition-transform hover:scale-[1.03]",
                              ev.tone,
                              selectedEvent === ei && "ring-2 ring-white/80",
                            )}
                          >
                            {ev.label}
                          </button>
                        ) : null,
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {selectedEvent !== null && (
                <div className="flex items-center justify-between rounded-lg border border-brand-violet/40 bg-brand-violet/10 px-3 py-2 text-[12px]">
                  <span>
                    <span className="text-dark-primary">{DAYS[EVENTS[selectedEvent].day]}</span> ·{" "}
                    {EVENTS[selectedEvent].label}
                  </span>
                  <span className="text-dark-on-surface-variant">Brief validé · équipe assignée</span>
                </div>
              )}
            </div>
          )}

          {tab === "tournages" && (
            <ul className="flex flex-col gap-2">
              {SHOOTS.filter((s) => site === 0 || s.site === SITES[site]).map((s) => (
                <li key={s.site + s.what} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
                  <div>
                    <p>{s.what}</p>
                    <p className="text-[11px] text-dark-on-surface-variant">
                      {s.site} · {s.date}
                    </p>
                  </div>
                  <StatusPill status={s.status} />
                </li>
              ))}
            </ul>
          )}

          {tab === "contenus" && (
            <div className="grid grid-cols-3 gap-2.5">
              {CONTENTS.filter((c) => site === 0 || c.site === SITES[site]).map((c) => (
                <div key={c.img} className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
                  <div className="relative h-[92px]">
                    <Image src={c.img} alt="" fill sizes="180px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex items-center justify-between px-2 py-1.5 text-[11px]">
                    <span className="text-dark-primary">{c.type}</span>
                    <span className="text-dark-on-surface-variant">{c.site}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "validations" && (
            <ul className="flex flex-col gap-2">
              {TO_VALIDATE.map((v) => {
                const done = validated.includes(v.id);
                return (
                  <li key={v.id} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
                    <div>
                      <p className={cn(done && "text-dark-on-surface-variant line-through")}>{v.label}</p>
                      <p className="text-[11px] text-dark-on-surface-variant">Demandé par : {v.by}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setValidated((list) => (done ? list.filter((x) => x !== v.id) : [...list, v.id]))
                      }
                      className={cn(
                        "flex items-center gap-1 rounded-full px-3 py-1 text-[11px] transition-colors",
                        done ? "bg-emerald-500/20 text-emerald-300" : "bg-white text-black hover:bg-violet-100",
                      )}
                    >
                      {done ? (
                        <>
                          <Check aria-hidden="true" className="h-3.5 w-3.5" /> Validé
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

          {tab === "sites" && (
            <ul className="flex flex-col gap-3">
              {SITE_PROGRESS.map((s) => (
                <li key={s.site} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[12px]">
                    <span>{s.site}</span>
                    <span className="text-dark-on-surface-variant">{s.value}% du plan éditorial</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-violet to-brand-glow transition-[width] duration-700"
                      style={{ width: `${s.value}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}

          {tab === "reporting" && (
            <div className="flex h-full flex-col gap-3">
              <div className="grid grid-cols-3 gap-2">
                {[
                  ["Contenus livrés", "128"],
                  ["Établissements actifs", "4"],
                  ["Délai moyen", "48 h"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                    <p className="text-[11px] text-dark-on-surface-variant">{k}</p>
                    <p className="font-display text-[20px] text-dark-primary">{v}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-1 items-end gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
                {REPORT.map((v, i) => (
                  <div key={i} className="group flex flex-1 flex-col items-center gap-1">
                    <span className="text-[10px] text-dark-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100">
                      {v}
                    </span>
                    <div
                      className="w-full origin-bottom animate-in zoom-in-50 rounded-t-md bg-gradient-to-t from-brand-violet to-brand-glow duration-500 hover:brightness-125"
                      style={{ height: `${v}px` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Laid out at a fixed size; the 3D scene scales it onto the laptop screen.
export const SCREEN_W = 760;
export const SCREEN_H = 475;
