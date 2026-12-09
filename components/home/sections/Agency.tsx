// Why Vanity, sectors, about/team, figures + FAQ, final CTA and local SEO block.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gamepad2, GraduationCap, Layers, Target, Users, Zap } from "lucide-react";

import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/site-nav";
import { FAQ, WHY, type Stat, type TeamMember } from "../content";
import { FaqAccordion } from "../fx/FaqAccordion";
import { Container, Eyebrow, PillLink, SectionTitle, glass } from "../primitives";

const WHY_ICONS = [Users, Zap, Layers, Target];

export function WhyVanity() {
  return (
    <section className="py-10">
      <Container>
        <div data-reveal className={`grid grid-cols-1 items-center gap-6 rounded-panel p-6 lg:grid-cols-12 ${glass}`}>
          <h2 className="font-display text-headline-sm text-dark-on-surface lg:col-span-3">Pourquoi choisir Vanity ?</h2>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {WHY.map((w, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <li key={w} className="flex items-center gap-3">
                  <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-dark-primary" />
                  <span className="font-body text-label-lg text-dark-on-surface-variant">{w}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

const SECTORS = [
  {
    icon: Gamepad2,
    title: "Réseaux de loisirs",
    text: "Karting, bowling, escape game, loisirs indoor, complexes sportifs et réseaux de centres.",
    image: "/img/gallery (8).webp",
    alt: "Décor néon d’un espace de loisirs filmé par Vanity Corp",
  },
  {
    icon: GraduationCap,
    title: "Établissements & réseaux institutionnels",
    text: "Écoles, campus, CFA, organismes de formation, associations, fondations et fédérations.",
    image: "/img/video-institutiionelle-screenshot.webp",
    alt: "Tournage d’une vidéo institutionnelle pour un réseau d’établissements",
  },
];

export function Sectors() {
  return (
    <section className="py-12">
      <Container>
        <div className="mb-8 text-center">
          <h2 className="font-body text-label-md uppercase tracking-[0.14em] text-dark-primary">
            Nous accompagnons notamment
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SECTORS.map(({ icon: Icon, ...s }) => (
            <Link
              key={s.title}
              data-reveal
              href={ROUTES.contact}
              className={`group relative flex flex-col justify-end overflow-hidden rounded-panel p-5 transition-colors md:min-h-[13.75rem] md:p-6 duration-state-change hover:border-brand-glow/60 ${glass}`}
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(min-width: 768px) 600px, 100vw"
                className="object-cover opacity-50 transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/75 to-transparent" />
              {/* Phones: icon + arrow on one row, title and text below at full width.
                  md+: icon | title + text | arrow. */}
              <div className="relative grid grid-cols-[1fr_auto] gap-x-4 gap-y-3 md:grid-cols-[auto_1fr_auto] md:gap-y-1">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-violet/40 bg-brand-violet/25 text-dark-primary backdrop-blur-md md:col-start-1 md:row-span-2 md:row-start-1">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="col-span-2 font-display text-headline-sm text-dark-on-surface md:col-span-1 md:col-start-2 md:row-start-1">
                  {s.title}
                </h3>
                <p className="col-span-2 font-body text-body-md text-dark-on-surface-variant md:col-span-1 md:col-start-2 md:row-start-2">
                  {s.text}
                </p>
                <span className="col-start-2 row-start-1 flex h-9 w-9 shrink-0 items-center justify-center self-center justify-self-end rounded-full border border-white/15 bg-dark-surface-container/80 text-dark-on-surface transition-colors group-hover:bg-brand-violet md:col-start-3 md:row-span-2 md:self-end">
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

const ABOUT_ILLUSTRATIONS = [
  { src: "/newicones/camera.png", label: "Caméra de tournage" },
  { src: "/newicones/story board.png", label: "Storyboard" },
  { src: "/newicones/director Chair.png", label: "Chaise de réalisateur" },
  { src: "/newicones/lighting.png", label: "Projecteur" },
  { src: "/newicones/microphone.png", label: "Micro" },
  { src: "/newicones/film reel.png", label: "Bobine de film" },
];

export function AboutTeam({ team }: { team: TeamMember[] }) {
  return (
    <section id="agence" className="scroll-mt-28 py-12">
      <Container>
        <div data-reveal className={`flex flex-col gap-10 rounded-panel p-6 lg:p-10 ${glass}`}>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-6">
              <Eyebrow>À propos</Eyebrow>
              <SectionTitle>
                Une équipe créative,
                <br />
                stratégique et terrain.
              </SectionTitle>
              <p className="text-pretty font-body text-body-lg text-dark-on-surface-variant">
                Vanity Corp réunit stratégie, gestion de projet, social media et production audiovisuelle pour
                renforcer les équipes communication qui doivent faire vivre plusieurs établissements.
              </p>
              <p className="text-pretty font-body text-body-md text-dark-on-surface-variant">
                Du brief à la production terrain, jusqu’à la déclinaison et à la diffusion des contenus, notre
                équipe intervient comme une extension de la vôtre.
              </p>
              <ul className="flex flex-wrap gap-2.5 pt-2">
                {["Stratégie claire", "Production terrain", "Déploiement multi-format"].map((b) => (
                  <li key={b} className="rounded-full border border-white/10 bg-dark-surface-container/80 px-4 py-1.5 font-body text-label-md text-dark-on-surface">
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3D production illustrations */}
            <ul aria-hidden="true" className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-6">
              {ABOUT_ILLUSTRATIONS.map((it, i) => (
                <li
                  key={it.src}
                  className="group relative aspect-square overflow-hidden rounded-card border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] transition-all duration-500 ease-surface-enter hover:-translate-y-1 hover:border-brand-glow/50 hover:shadow-[0_18px_40px_-16px_rgba(168,85,247,0.6)]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(168,85,247,0.25),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-[14%] animate-float" style={{ animationDelay: `${i * -0.8}s` }}>
                    <Image
                      src={it.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 180px, 30vw"
                      className="object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-surface-enter group-hover:-rotate-6 group-hover:scale-110"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {team.length > 0 && (
            <div className="flex flex-col gap-4 border-t border-white/10 pt-8">
              <div className="flex flex-col gap-1.5">
                <Eyebrow>Une équipe dédiée à vos projets</Eyebrow>
                <h3 className="font-display text-headline-md text-dark-on-surface">Plusieurs métiers. Une seule équipe.</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Stratégie, gestion de projet, tournage, montage, motion design, social media et photographie.
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3 lg:grid-cols-6">
                {team.map((m) => (
                  <li key={m.name} className="flex flex-col gap-1 rounded-card border border-white/10 bg-dark-surface-container/70 p-4">
                    <span className="font-body text-title-lg text-dark-on-surface">{m.name}</span>
                    <span className="font-body text-label-md text-dark-primary">{m.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export function StatsFaq({ stats }: { stats: Stat[] }) {
  const hasStats = stats.length > 0;
  return (
    <section className="py-12">
      <Container className={cn("grid grid-cols-1 items-start gap-8", hasStats && "lg:grid-cols-12")}>
        {hasStats && (
          <div className={`flex flex-col gap-6 rounded-panel p-6 lg:col-span-5 ${glass}`}>
            <h2 className="font-display text-headline-md text-dark-on-surface">Vanity en chiffres</h2>
            <dl className="grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1">
                  <dt className="font-body text-body-md text-dark-on-surface-variant">{s.label}</dt>
                  <dd className="font-display text-headline-lg tabular-nums text-dark-primary">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className={cn("flex flex-col gap-4", hasStats ? "lg:col-span-7" : "mx-auto w-full max-w-3xl")}>
          <h2 data-reveal className="font-display text-headline-md text-dark-on-surface">Questions fréquentes</h2>
          <FaqAccordion items={FAQ} />
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="py-8">
      <Container>
        <div data-reveal="scale" className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-panel border border-white/10 p-8 lg:flex-row lg:items-center lg:p-12">
          <Image
            src="/img/gallery (4).webp"
            alt=""
            fill
            sizes="(min-width: 1240px) 1240px, 100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-surface/90 via-brand-violet/40 to-dark-surface/90" />
          <div className="relative flex max-w-xl flex-col gap-3">
            <SectionTitle>Vous avez plusieurs établissements à faire vivre ?</SectionTitle>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Parlons de vos enjeux et voyons comment Vanity peut renforcer votre équipe communication et organiser
              la production de contenus à l’échelle de votre réseau.
            </p>
          </div>
          <div className="relative shrink-0">
            <PillLink href={ROUTES.contact}>Parler de votre réseau</PillLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function LocalSeo() {
  return (
    <section className="py-12 pb-20">
      <Container>
        <div data-reveal className={`grid grid-cols-1 items-center gap-8 rounded-panel p-6 lg:grid-cols-12 lg:p-8 ${glass}`}>
          <div className="relative h-56 overflow-hidden rounded-card lg:col-span-5">
            <Image
              src="/img/Production.webp"
              alt="L’équipe de l’agence Vanity Corp à Massy, en Essonne"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-7">
            <Eyebrow>Agence de communication en Essonne</Eyebrow>
            <h2 className="text-balance font-display text-headline-md text-dark-on-surface">
              Basés à Massy.
              <br />
              Actifs dans toute l’Île-de-France.
            </h2>
            <p className="text-pretty font-body text-body-md text-dark-on-surface-variant">
              Vanity Corp accompagne les entreprises et organisations de l’Essonne et d’Île-de-France dans leur
              stratégie de communication, leur production audiovisuelle et leurs contenus digitaux. Basée à Massy
              (91), notre équipe intervient notamment autour de Massy, Paris-Saclay, Palaiseau, Évry-Courcouronnes
              et Paris, puis partout en France selon les projets.
            </p>
            <ul className="flex flex-wrap items-center gap-2.5 pt-1">
              {["Massy (91)", "Essonne", "Île-de-France", "France"].map((z) => (
                <li key={z} className="rounded-full border border-white/10 bg-dark-surface-container/75 px-4 py-1.5 font-body text-label-md text-dark-on-surface">
                  {z}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
