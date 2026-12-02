// components/Navbar.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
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
      <nav
        aria-label="Navigation principale"
        className="relative mx-auto max-w-[1240px] rounded-card border border-white/10 bg-dark-surface/60 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
      >
        {/* Subtle top highlight for the glass edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <div className="flex h-16 items-center justify-between gap-4 pl-6 pr-3 lg:h-[72px] lg:pl-8">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Vanity Corp — Accueil"
            className="shrink-0"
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

              <div
                id="expertise-menu"
                className={cn(
                  "absolute left-0 top-full w-[300px] pt-3 transition-all duration-surface-enter ease-surface-enter",
                  expertiseOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0",
                )}
              >
                <ul className="flex flex-col gap-1 rounded-card border border-white/10 bg-dark-surface-container-low/90 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
                  {EXPERTISE_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        tabIndex={expertiseOpen ? 0 : -1}
                        className={cn(
                          "block rounded-xl px-4 py-3 text-label-lg transition-colors duration-state-change",
                          isActive(l.href)
                            ? "bg-brand-violet/20 text-dark-on-surface"
                            : "text-dark-on-surface-variant hover:bg-white/5 hover:text-dark-on-surface",
                        )}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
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
              className="hidden items-center gap-2 rounded-2xl bg-dark-inverse-surface px-5 py-3 text-label-lg text-dark-inverse-on-surface transition-transform duration-state-change ease-state-change hover:scale-[1.02] sm:inline-flex"
            >
              {PRIMARY_CTA.label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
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
            "grid overflow-hidden transition-[grid-template-rows] duration-surface-enter ease-surface-enter lg:hidden",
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
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-dark-inverse-surface px-5 py-3 text-label-lg text-dark-inverse-on-surface"
              >
                {PRIMARY_CTA.label}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
