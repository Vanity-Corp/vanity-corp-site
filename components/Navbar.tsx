// components/Navbar.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { GlassShine } from "@/components/GlassShine";
import { ArrowChip } from "@/components/home/primitives";
import {
  EXPERTISE_LINKS,
  MAIN_LINKS,
  PRIMARY_CTA,
  ROUTES,
  type NavLink,
} from "@/lib/site-nav";

const linkBase =
  "rounded-full px-4 py-2 font-body text-label-lg transition-colors duration-state-change ease-state-change";

export default function Navbar({
  hasArticles = false,
}: {
  hasArticles?: boolean;
}): JSX.Element {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);

  const links: NavLink[] = hasArticles
    ? [...MAIN_LINKS, { label: "Actualités", href: ROUTES.blog }]
    : MAIN_LINKS;

  const isActive = (href: string) =>
    !href.includes("#") && href !== "/" && pathname.startsWith(href);
  const expertiseActive = EXPERTISE_LINKS.some((l) => isActive(l.href));
  const [featured, ...others] = EXPERTISE_LINKS;

  // Close every menu on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setExpertiseOpen(false);
    setMobileExpertiseOpen(false);
  }, [pathname]);

  // Close the dropdown on outside click / Escape.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExpertiseOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpertiseOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Lets other fixed UI (e.g. the mobile CTA bar) step aside while the menu is open.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", mobileOpen);
    return () => document.documentElement.removeAttribute("data-menu-open");
  }, [mobileOpen]);

  const openExpertise = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setExpertiseOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setExpertiseOpen(false), 150);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 font-body sm:px-6 sm:pt-4">
      {/* Scrim: swallows taps outside the open mobile menu so they never reach the page below. */}
      {mobileOpen && (
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 -z-10 cursor-default bg-black/50 backdrop-blur-[0.125rem] lg:hidden"
        />
      )}
      <nav
        aria-label="Navigation principale"
        className={cn(
          "relative mx-auto max-w-page rounded-card border border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-surface-enter",
          mobileOpen ? "bg-dark-surface/95 lg:bg-white/[0.04]" : "bg-white/[0.04]",
        )}
      >
        <GlassShine />

        <div className="relative flex h-16 items-center justify-between gap-4 pl-6 pr-3 lg:h-[4.5rem] lg:pl-8">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Vanity Corp — Accueil"
            className="inline-flex min-h-11 shrink-0 items-center"
          >
            <Image
              src="/vanity_corp_logo.svg"
              alt="Vanity Corp"
              width={155}
              height={32}
              priority
              className="h-8 w-auto lg:h-10"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openExpertise}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={expertiseOpen}
                aria-controls="expertise-menu"
                onClick={() => setExpertiseOpen((v) => !v)}
                className={cn(
                  linkBase,
                  "inline-flex items-center gap-1.5 border",
                  expertiseOpen || expertiseActive
                    ? "border-brand-glow/80 bg-brand-violet/10 text-dark-on-surface shadow-[0_0_24px_rgba(168,85,247,0.25)]"
                    : "border-transparent text-dark-on-surface hover:bg-white/5",
                )}
              >
                Expertise
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 transition-transform duration-state-change",
                    expertiseOpen && "rotate-180",
                  )}
                />
              </button>

              {/* Mega menu — previous layout: featured expertise on the left,
                  the other expertises as cards on the right, footer strip below. */}
              <div
                id="expertise-menu"
                className={cn(
                  "absolute left-0 top-full w-max pt-3 transition-all duration-surface-enter ease-surface-enter",
                  expertiseOpen
                    ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none translate-y-2 scale-[0.98] opacity-0",
                )}
              >
                <div className="rounded-panel border border-white/10 bg-dark-surface-container-low p-5 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
                  <div className="flex items-stretch gap-5">
                    {/* Featured expertise */}
                    <Link
                      href={featured.href}
                      tabIndex={expertiseOpen ? 0 : -1}
                      className="group flex w-[14.375rem] flex-col items-center rounded-card border border-white/10 bg-gradient-to-b from-brand-violet/25 to-transparent p-4 text-center transition-colors duration-state-change hover:border-brand-glow/60"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-dark-surface/60">
                        <Image
                          src={featured.image}
                          alt=""
                          fill
                          sizes="200px"
                          className="object-contain p-2 transition-transform duration-surface-enter group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-4 font-display text-title-lg uppercase tracking-wide text-dark-on-surface">
                        {featured.label}
                      </span>
                      <span className="mt-1 text-body-md text-dark-on-surface-variant">
                        {featured.description}
                      </span>
                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-dark-inverse-surface px-4 py-1.5 text-label-lg text-dark-inverse-on-surface">
                        Découvrir
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </Link>

                    {/* Other expertises */}
                    <ul className="flex w-[21.25rem] flex-col gap-3">
                      {others.map((l) => (
                        <li key={l.href} className="flex-1">
                          <Link
                            href={l.href}
                            tabIndex={expertiseOpen ? 0 : -1}
                            className={cn(
                              "group flex h-full items-center gap-4 rounded-card border p-3 transition-colors duration-state-change",
                              isActive(l.href)
                                ? "border-brand-glow/60 bg-brand-violet/15"
                                : "border-white/10 bg-dark-surface/40 hover:border-brand-glow/40 hover:bg-white/5",
                            )}
                          >
                            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-dark-surface/60">
                              <Image
                                src={l.image}
                                alt=""
                                fill
                                sizes="96px"
                                className="object-contain p-1.5 transition-transform duration-surface-enter group-hover:scale-110"
                              />
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <span className="font-body text-title-lg text-dark-on-surface">{l.label}</span>
                              <span className="text-body-md text-dark-on-surface-variant">{l.description}</span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer strip */}
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <span className="text-body-md text-dark-on-surface-variant">
                      Vous ne trouvez pas ce que vous cherchez ?
                    </span>
                    <Link
                      href={PRIMARY_CTA.href}
                      tabIndex={expertiseOpen ? 0 : -1}
                      className="inline-flex items-center gap-1.5 text-label-lg text-dark-primary hover:underline"
                    >
                      Parler de votre projet
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  linkBase,
                  isActive(l.href)
                    ? "bg-white/10 text-dark-on-surface"
                    : "text-dark-on-surface hover:bg-white/5",
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <Link
              href={PRIMARY_CTA.href}
              className="group/pill hidden items-center gap-3 rounded-full bg-[#F0F0F0] py-1.5 pl-5 pr-1.5 text-label-lg text-dark-inverse-on-surface transition-transform duration-state-change ease-state-change hover:scale-[1.02] sm:inline-flex"
            >
              {PRIMARY_CTA.label}
              <ArrowChip className="h-9 w-9" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-dark-on-surface lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu — expands inside the same glass container */}
        <div
          id="mobile-menu"
          className={cn(
            "relative grid overflow-hidden transition-[grid-template-rows] duration-surface-enter ease-surface-enter lg:hidden",
            mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="min-h-0">
            <div className="flex flex-col gap-1 border-t border-white/10 px-3 pb-4 pt-3">
              <button
                type="button"
                onClick={() => setMobileExpertiseOpen((v) => !v)}
                aria-expanded={mobileExpertiseOpen}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-label-lg text-dark-on-surface hover:bg-white/5"
              >
                Expertise
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 transition-transform duration-state-change",
                    mobileExpertiseOpen && "rotate-180",
                  )}
                />
              </button>
              {mobileExpertiseOpen && (
                <ul className="ml-4 flex flex-col gap-1 border-l border-brand-violet/40 pl-2">
                  {EXPERTISE_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl px-4 py-2.5 text-label-lg text-dark-on-surface-variant hover:bg-white/5 hover:text-dark-on-surface"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-label-lg",
                    isActive(l.href)
                      ? "bg-brand-violet/20 text-dark-on-surface"
                      : "text-dark-on-surface hover:bg-white/5",
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href={PRIMARY_CTA.href}
                onClick={() => setMobileOpen(false)}
                className="group/pill mt-2 inline-flex items-center justify-between gap-3 rounded-full bg-[#F0F0F0] py-1.5 pl-6 pr-1.5 text-label-lg text-dark-inverse-on-surface"
              >
                {PRIMARY_CTA.label}
                <ArrowChip />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
