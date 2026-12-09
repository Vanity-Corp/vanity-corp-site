// Method, expertises, case studies and Vanity Hub.
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Clapperboard,
  Images,
  Megaphone,
  Network,
  Podcast,
  Send,
  SquareCheck,
  Video,
} from "lucide-react";

import { ROUTES } from "@/lib/site-nav";
import { CASES, HUB_FEATURES, METHOD_STEPS } from "../content";
import { GlowCard } from "../fx/GlowCard";
import { HubLaptop } from "../fx/HubLaptop";
import { Accent, Container, Eyebrow, PillLink, SectionTitle, glass } from "../primitives";

const STEP_ICONS = [Network, Video, Images, Send, BarChart3];

export function Method() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div data-reveal className="mx-auto mb-12 flex max-w-2xl flex-col gap-3 text-center">
          <Eyebrow>Notre méthode</Eyebrow>
          <SectionTitle>
            Un accompagnement de A à Z
            <br />
            pour faire vivre tout <Accent>votre réseau.</Accent>
          </SectionTitle>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {METHOD_STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={step.title} data-reveal className="relative">
                <article
                  className={`group relative flex h-full flex-row items-start gap-4 overflow-hidden rounded-card p-5 text-left transition-all sm:flex-col sm:items-center sm:gap-3 sm:text-center duration-surface-enter ease-surface-enter hover:-translate-y-2 hover:border-brand-glow/60 hover:shadow-[0_20px_50px_-18px_rgba(168,85,247,0.6)] ${glass}`}
                >
                  {/* Violet wash rising from the bottom */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-brand-violet/35 via-brand-violet/10 to-transparent transition-transform duration-500 ease-surface-enter group-hover:translate-y-0"
                  />
                  {/* Big step number watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-4 font-display text-[88px] leading-none text-white/[0.04] transition-all duration-500 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:text-brand-glow/20"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-violet/40 bg-brand-violet/20 text-dark-primary transition-all duration-500 ease-surface-enter group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:border-brand-glow group-hover:bg-brand-violet group-hover:text-white group-hover:shadow-[0_0_24px_rgba(168,85,247,0.7)]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="relative flex flex-col gap-1.5 sm:items-center sm:gap-3">
                    <h3 className="font-display text-headline-sm text-dark-on-surface">
                      {String(i + 1).padStart(2, "0")}. {step.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant transition-colors duration-500 group-hover:text-dark-on-surface">
                      {step.text}
                    </p>
                  </div>
                </article>
                {i < METHOD_STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-3.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-dark-outline lg:block"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

const EXPERTISES = [
  {
    icon: Megaphone,
    title: "Accompagnement communication",
    text: "Stratégie de communication, ligne éditoriale, community management, campagnes, newsletters, coordination et reporting.",
    cta: "Découvrir l’accompagnement",
    href: ROUTES.accompagnement,
    image: "/img/Stratégie.webp",
    alt: "Atelier de stratégie de communication avec l’équipe Vanity Corp",
  },
  {
    icon: Clapperboard,
    title: "Production audiovisuelle",
    text: "Production vidéo, tournage, photographie, montage, motion design, interviews, événementiel et formats publicitaires.",
    cta: "Découvrir la production",
    href: ROUTES.production,
    image: "/img/Social Media.webp",
    alt: "Tournage d’un contenu vidéo pour les réseaux sociaux",
  },
  {
    icon: Podcast,
    title: "Studio de tournage à Massy",
    text: "Notre studio en Essonne (91) accueille interviews, podcasts, shootings, contenus social media et productions audiovisuelles.",
    cta: "Découvrir le studio",
    href: ROUTES.studio,
    image: "/img/studio.jpg",
    alt: "Studio de tournage et podcast Vanity Corp à Massy, en Essonne",
  },
];

export function Expertises() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div data-reveal className="mx-auto mb-12 flex max-w-2xl flex-col gap-3 text-center">
          <Eyebrow>Nos expertises</Eyebrow>
          <SectionTitle>Trois façons de travailler avec Vanity.</SectionTitle>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EXPERTISES.map(({ icon: Icon, ...e }) => (
            <GlowCard key={e.title} className="rounded-panel">
            <article data-reveal className={`flex h-full flex-col overflow-hidden rounded-panel ${glass}`}>
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={e.image}
                  alt={e.alt}
                  fill
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="object-cover transition-transform duration-700 ease-surface-enter group-hover/glow:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-low/80 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-violet/40 bg-brand-violet/20 text-dark-primary">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="font-body text-title-lg text-dark-on-surface">{e.title}</h3>
                </div>
                <p className="flex-1 font-body text-body-md text-dark-on-surface-variant">{e.text}</p>
                <div className="pt-2">
                  <PillLink href={e.href} className="px-4 py-2.5">
                    {e.cta}
                  </PillLink>
                </div>
              </div>
            </article>
            </GlowCard>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CaseStudies() {
  return (
    <section className="py-16 lg:py-20">
      <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div data-reveal className="flex flex-col justify-between gap-6 lg:col-span-3">
          <div className="flex flex-col gap-3">
            <Eyebrow>Réalisations &amp; cas clients</Eyebrow>
            <SectionTitle>La preuve par le terrain.</SectionTitle>
            <p className="text-pretty font-body text-body-md text-dark-on-surface-variant">
              Découvrez comment Vanity accompagne des réseaux, entreprises et organisations pour produire des
              contenus au plus près de leurs établissements et de leurs équipes.
            </p>
          </div>
          <div>
            <PillLink href={ROUTES.realisations}>Voir toutes nos réalisations</PillLink>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-9">
          {CASES.map((c) => (
            <Link
              key={c.name}
              data-reveal
              href={ROUTES.realisations}
              className={`group flex flex-col overflow-hidden rounded-panel transition-colors duration-state-change hover:border-brand-glow/60 ${glass}`}
            >
              <div className="relative h-40 w-full overflow-hidden">
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 768px) 300px, 100vw"
                    className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-violet/50 via-dark-surface-container to-dark-surface">
                    <span className="font-display text-headline-md uppercase tracking-wide text-dark-on-surface/90">
                      {c.name}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2 p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-headline-sm text-dark-on-surface">{c.name}</h3>
                    <p className="font-body text-label-md text-dark-primary">{c.tag}</p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-dark-surface-container/80 text-dark-on-surface transition-colors group-hover:bg-brand-violet">
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant">{c.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function VanityHub() {
  return (
    <section className="py-8">
      <Container>
        <div
          data-reveal="scale"
          className="relative overflow-hidden rounded-panel border border-brand-glow/30 bg-gradient-to-r from-[#2a0f4f] via-[#4c1d95]/70 to-dark-surface-container-low p-6 lg:p-10"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-glow/40 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HubLaptop />
              <p className="mt-2 text-center font-body text-label-md text-violet-200/80">
                Démo interactive, données fictives : cliquez dans l’écran pour explorer.
              </p>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="flex flex-col gap-3">
                <Eyebrow>Vanity Hub</Eyebrow>
                <h2 className="text-balance font-display text-headline-md text-dark-on-surface">
                  Pilotez toute votre communication depuis un seul espace.
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Calendrier éditorial, tournages, briefs, contenus, validations et demandes : Vanity Hub
                  centralise le suivi de votre communication multi-établissements pour gagner en visibilité, en
                  réactivité et en coordination.
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {HUB_FEATURES.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-dark-surface/40 px-3.5 py-2.5 backdrop-blur-md"
                  >
                    <SquareCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-glow" />
                    <span className="font-body text-label-lg text-dark-on-surface">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
