"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { useHasArticles } from "@/lib/articles-context";
import { GlassShine } from "@/components/GlassShine";
import { CONTACT, EXPERTISE_LINKS, ROUTES, SOCIALS, type NavLink } from "@/lib/site-nav";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.656 1.029c1.637-.025 3.262-.012 4.886-.025a7.762 7.762 0 0 0 2.189 5.213 8.278 8.278 0 0 0 5.299 2.237v5.036a13.07 13.07 0 0 1-5.249-1.213 15.94 15.94 0 0 1-2.025-1.162c-.012 3.649.012 7.298-.025 10.934a9.548 9.548 0 0 1-1.687 4.923 9.31 9.31 0 0 1-7.385 4.011 9.106 9.106 0 0 1-5.099-1.286 9.432 9.432 0 0 1-4.562-7.135c-.025-.625-.037-1.25-.012-1.862a9.412 9.412 0 0 1 10.965-8.34c.025 1.849-.05 3.699-.05 5.548a4.29 4.29 0 0 0-5.474 2.649 4.96 4.96 0 0 0-.175 2.012 4.256 4.256 0 0 0 4.383 3.586 4.202 4.202 0 0 0 3.461-2.012 2.893 2.893 0 0 0 .512-1.325c.125-2.237.075-4.461.087-6.698.012-5.036-.012-10.06.025-15.083z" />
    </svg>
  );
}

const STUDIO_LINKS: NavLink[] = [
  { label: "Studio de tournage Massy", href: ROUTES.studio },
  { label: "Interviews", href: ROUTES.studio },
  { label: "Podcasts", href: ROUTES.studio },
  { label: "Shootings", href: ROUTES.studio },
];

// Local pages don't exist yet: zones are plain text (no fake local pages, per SEO brief).
const ZONES = ["Massy (91)", "Essonne", "Île-de-France", "France"];

function Column({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-4 ${className ?? ""}`}>
      <p className="font-body text-label-lg text-dark-on-surface">{title}</p>
      <ul className="flex flex-col font-body text-body-md text-dark-on-surface-variant lg:gap-2.5">
        {children}
      </ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-flex min-h-11 items-center transition-colors duration-state-change hover:text-dark-primary lg:min-h-0">
        {children}
      </Link>
    </li>
  );
}

const socialClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-dark-on-surface-variant transition-colors duration-state-change hover:border-brand-glow/60 hover:text-dark-on-surface";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasArticles = useHasArticles();

  return (
    <footer className="relative w-full rounded-t-[40px] border border-b-0 border-white/[0.18] bg-white/[0.04] font-body text-dark-on-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-2xl backdrop-saturate-150">
      <GlassShine />
      <div className="relative mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)] lg:gap-8">
        <div className="col-span-2 flex flex-col gap-3 sm:col-span-3 lg:col-span-1">
          <Link href="/" aria-label="Vanity Corp — Accueil" className="w-fit">
            <Image
              src="/vanity_corp_Icon_color.svg"
              alt="Vanity Corp"
              width={56}
              height={48}
              className="h-12 w-auto"
            />
          </Link>
          <p className="max-w-xs text-body-md text-dark-on-surface-variant">
            Agence de communication &amp; production audiovisuelle à Massy, Essonne (91),
            spécialisée dans l’accompagnement des réseaux multi-établissements.
          </p>
        </div>

        <Column title="Expertise">
          {EXPERTISE_LINKS.map((l) => (
            <FooterLink key={l.label} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </Column>

        <Column title="Studio">
          {STUDIO_LINKS.map((l) => (
            <FooterLink key={l.label} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </Column>

        <Column title="Ressources">
          <FooterLink href={ROUTES.realisations}>Réalisations</FooterLink>
          <FooterLink href={ROUTES.agence}>L’agence</FooterLink>
          {hasArticles && <FooterLink href={ROUTES.blog}>Conseils</FooterLink>}
        </Column>

        <Column title="Zones">
          {ZONES.map((z) => (
            <li key={z} className="py-2 lg:py-0">
              {z}
            </li>
          ))}
        </Column>

        <Column title="Contact" className="col-span-2 sm:col-span-1">
          <li>
            <Link href={ROUTES.contact} className="inline-flex min-h-11 items-center text-dark-primary hover:underline lg:min-h-0">
              Parler de votre projet
            </Link>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-11 items-center hover:text-dark-primary lg:min-h-0">
              {CONTACT.email}
            </a>
          </li>
          <li className="py-2 lg:py-0">{CONTACT.locality}</li>
          <li className="flex items-center gap-2.5 pt-2">
            <a href={SOCIALS.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer" className={socialClass}>
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={SOCIALS.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className={socialClass}>
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={SOCIALS.tiktok} aria-label="TikTok" target="_blank" rel="noopener noreferrer" className={socialClass}>
              <TikTokIcon className="h-4 w-4" />
            </a>
          </li>
        </Column>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-6 py-5 text-body-md text-dark-outline sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Vanity Corp. Tous droits réservés.</p>
          <Link href={ROUTES.legal} className="inline-flex min-h-11 items-center hover:text-dark-on-surface sm:min-h-0">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}
