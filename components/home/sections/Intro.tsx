// Hero, clients strip and the multi-establishment problem statement.
import Image from "next/image";
import { Check, MapPin, Play, RefreshCw, Zap } from "lucide-react";

import { ROUTES } from "@/lib/site-nav";
import { CLIENT_LOGOS, HERO } from "../content";
import { TiltCard } from "../fx/TiltCard";
import { Accent, Container, Eyebrow, PillLink, SectionTitle, glass } from "../primitives";

const SHOWREEL = {
  desktop: "/videos/SHOWREEL%202025_2026_V6SQ2.mp4",
  tablet: "/videos/Showreel%20tablette.mp4",
  mobile: "/videos/Showreel%20mobile.mp4",
  poster: "/fallback.webp",
};

export function Hero() {
  return (
    <section className="relative flex min-h-svh w-full flex-col justify-center overflow-hidden border-b border-white/10">
      {/* Showreel background */}
      <div className="absolute inset-0">
        <video
          aria-hidden="true"
          className="h-full w-full object-cover opacity-70 motion-reduce:hidden"
          poster={SHOWREEL.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={SHOWREEL.mobile} type="video/mp4" media="(max-width: 640px)" />
          <source src={SHOWREEL.tablet} type="video/mp4" media="(max-width: 1024px)" />
          <source src={SHOWREEL.desktop} type="video/mp4" />
        </video>
        <Image
          src={SHOWREEL.poster}
          alt=""
          fill
          sizes="100vw"
          priority
          aria-hidden="true"
          className="hidden object-cover opacity-70 motion-reduce:block"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/80 to-dark-surface/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface/50" />
        <div className="absolute -right-24 top-1/4 h-[30rem] w-[30rem] rounded-full bg-brand-violet/25 blur-3xl" />
      </div>

      <Container className="relative pb-8 pt-24 sm:pb-12 sm:pt-36 lg:pb-16 lg:pt-44">
        <div className="flex max-w-3xl flex-col gap-4 sm:gap-5 min-[2200px]:max-w-[62rem]">
          <div data-hero-item className="flex flex-col items-start gap-2.5">
            <Eyebrow>{HERO.eyebrow}</Eyebrow>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-dark-surface-container-low/70 px-3.5 py-1 font-body text-label-md uppercase tracking-wider text-dark-on-surface-variant backdrop-blur-xl [@media(max-width:639px)_and_(max-height:760px)]:hidden">
              {HERO.badge}
            </span>
          </div>

          <h1 data-hero-item className="font-display text-[1.75rem] font-bold leading-[2.125rem] tracking-[-0.5px] text-dark-on-surface sm:text-display-lg-mobile md:text-display-lg min-[2200px]:text-[4.5rem] min-[2200px]:leading-[1.08]">
            {HERO.titleLine1}
            <br />
            {HERO.titleLead}
            <Accent>{HERO.titleAccent}</Accent>
          </h1>

          <p data-hero-item className="max-w-prose text-pretty font-body text-[0.875rem] leading-[1.375rem] text-dark-on-surface-variant sm:text-body-lg min-[2200px]:max-w-[44rem] min-[2200px]:text-[1.25rem] min-[2200px]:leading-[1.7rem]">
            {HERO.body}
          </p>

          <div data-hero-item className="flex flex-row items-center gap-2 pt-1 sm:gap-3 sm:pt-2">
            <PillLink
              href={ROUTES.contact}
              mobileIcon={false}
              className="min-h-10 flex-1 whitespace-nowrap px-3 py-2 text-[0.8125rem] sm:min-h-11 sm:flex-none sm:text-label-lg"
            >
              Parler de votre réseau
            </PillLink>
            <PillLink
              href={ROUTES.realisations}
              variant="ghost"
              icon={false}
              className="min-h-10 flex-1 whitespace-nowrap px-3 py-2 text-[0.8125rem] sm:min-h-11 sm:flex-none sm:px-5 sm:py-3 sm:text-label-lg"
            >
              <Play aria-hidden="true" className="hidden h-4 w-4 text-dark-primary sm:block" />
              Voir nos réalisations
            </PillLink>
          </div>
        </div>

        <ul data-hero-item className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 sm:mt-12 sm:gap-x-6 sm:gap-y-3 sm:pt-6 [@media(max-width:639px)_and_(max-height:760px)]:hidden">
          {HERO.keywords.map((k) => (
            <li key={k} className="inline-flex items-center gap-1.5 font-body text-[0.8125rem] font-semibold leading-5 text-dark-on-surface-variant sm:gap-2 sm:text-label-lg">
              <Check aria-hidden="true" className="h-4 w-4 text-dark-primary" />
              {k}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ClientsStrip() {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const loop = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <section aria-labelledby="clients-title" className="border-b border-white/10 bg-dark-surface-container-lowest/70">
      {/* Title and logo track share the centered page grid, faded on both edges. */}
      <Container className="flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:gap-12">
        <h2
          id="clients-title"
          className="shrink-0 whitespace-nowrap font-display text-headline-sm text-dark-on-surface lg:text-headline-md"
        >
          Ils nous font confiance
        </h2>
        <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <ul className="flex w-max animate-logo-marquee items-center gap-16 [--marquee-duration:80s] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {loop.map((c, i) => (
              <li key={`${c.name}-${i}`} aria-hidden={i >= CLIENT_LOGOS.length || undefined} className="shrink-0">
                <Image
                  src={c.src}
                  alt={i < CLIENT_LOGOS.length ? `Logo ${c.name}` : ""}
                  width={160}
                  height={80}
                  loading="eager"
                  className="h-20 w-40 object-contain opacity-90 grayscale brightness-150 transition duration-state-change hover:opacity-100 hover:grayscale-0 hover:brightness-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function MultiSite() {
  return (
    <section id="multi-etablissements" className="scroll-mt-28 py-16 lg:py-24">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Two establishments, two tilting 3D cards */}
        <div data-reveal className="relative h-[23.75rem] sm:h-[27.5rem] lg:col-span-6">
          <div className="absolute -inset-6 rounded-full bg-brand-violet/20 blur-3xl" aria-hidden="true" />

          <TiltCard className="absolute left-0 top-0 z-10 h-[64%] w-[72%] -rotate-3" innerClassName="rounded-panel">
            <div className={`relative h-full w-full overflow-hidden rounded-panel p-2 ${glass}`}>
              <div className="relative h-full w-full overflow-hidden rounded-card">
                <Image
                  src="/img/gallery (9).webp"
                  alt="Façade d’un établissement filmée de nuit par l’équipe Vanity Corp"
                  fill
                  sizes="(min-width: 1024px) 440px, 75vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              className="absolute -top-3 left-4 sm:-bottom-4 sm:top-auto sm:left-5 flex items-center gap-2.5 rounded-xl border border-white/15 bg-dark-surface-container/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl"
              style={{ transform: "translateZ(50px)" }}
            >
              <MapPin aria-hidden="true" className="h-4 w-4 text-dark-primary" />
              <span className="font-body text-label-md text-dark-on-surface">Production locale</span>
            </div>
          </TiltCard>

          <TiltCard className="absolute bottom-0 right-0 z-20 h-[56%] w-[62%] rotate-3" innerClassName="rounded-panel">
            <div className={`relative h-full w-full overflow-hidden rounded-panel p-2 ${glass}`}>
              <div className="relative h-full w-full overflow-hidden rounded-card">
                <Image
                  src="/img/gallery (10).webp"
                  alt="Salle d’un restaurant du réseau mise en lumière pour un tournage"
                  fill
                  sizes="(min-width: 1024px) 380px, 65vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              className="absolute -top-4 right-5 flex items-center gap-2.5 rounded-xl border border-white/15 bg-dark-surface-container/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl"
              style={{ transform: "translateZ(60px)" }}
            >
              <RefreshCw aria-hidden="true" className="h-4 w-4 text-dark-primary" />
              <span className="font-body text-label-md text-dark-on-surface">Image cohérente</span>
            </div>
          </TiltCard>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6">
          <div data-reveal className="flex flex-col gap-5">
            <Eyebrow>Communication multi-établissements</Eyebrow>
            <SectionTitle>
              Plusieurs établissements.
              <br />
              Une seule équipe communication.
            </SectionTitle>
            <p className="max-w-prose text-pretty font-body text-body-lg text-dark-on-surface-variant">
              Quand le siège doit faire vivre plusieurs sites, récupérer les actualités locales, produire des
              contenus et maintenir une image cohérente, le temps et les ressources manquent vite.
            </p>
          </div>
          <div data-reveal className={`flex flex-col gap-2 rounded-card p-5 ${glass}`}>
            <p className="flex items-center gap-2 font-body text-title-lg text-dark-primary">
              <Zap aria-hidden="true" className="h-5 w-5" />
              C’est précisément là que Vanity intervient.
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Nous devenons l’extension opérationnelle de votre équipe communication pour produire sur le
              terrain, transformer la matière en contenus et organiser leur déploiement à l’échelle de votre
              réseau.
            </p>
          </div>
          <div data-reveal className="pt-2">
            <PillLink href={ROUTES.accompagnement} className="w-full text-left sm:w-auto">
              <span className="text-balance">
                Découvrir notre accompagnement <span className="whitespace-nowrap">multi-établissements</span>
              </span>
            </PillLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
