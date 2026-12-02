// Hero, clients strip and the multi-establishment problem statement.
import Image from "next/image";
import { Check, MapPin, Play, RefreshCw, Zap } from "lucide-react";

import { ROUTES } from "@/lib/site-nav";
import { CLIENTS, HERO } from "../content";
import { Accent, Container, Eyebrow, PillLink, SectionTitle, glass } from "../primitives";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <Image
          src="/img/studio.jpg"
          alt="Plateau de tournage et caméra au studio Vanity Corp à Massy, en Essonne"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_40%] opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/90 to-dark-surface/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface/60" />
        <div className="absolute -right-24 top-1/4 h-[480px] w-[480px] rounded-full bg-brand-violet/25 blur-3xl" />
      </div>

      <Container className="relative pb-12 pt-36 lg:pb-16 lg:pt-44">
        <div className="flex max-w-3xl flex-col gap-5">
          <div className="flex flex-col items-start gap-2.5">
            <Eyebrow>{HERO.eyebrow}</Eyebrow>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-dark-surface-container-low/70 px-3.5 py-1 font-body text-label-md uppercase tracking-wider text-dark-on-surface-variant backdrop-blur-xl">
              {HERO.badge}
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile text-dark-on-surface md:text-display-lg">
            {HERO.titleLine1}
            <br />
            {HERO.titleLead}
            <Accent>{HERO.titleAccent}</Accent>
          </h1>

          <p className="max-w-prose text-pretty font-body text-body-lg text-dark-on-surface-variant">
            {HERO.body}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <PillLink href={ROUTES.contact}>Parler de votre réseau</PillLink>
            <PillLink href={ROUTES.realisations} variant="ghost" icon={false}>
              <Play aria-hidden="true" className="h-4 w-4 text-dark-primary" />
              Voir nos réalisations
            </PillLink>
          </div>
        </div>

        <ul className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6">
          {HERO.keywords.map((k) => (
            <li key={k} className="inline-flex items-center gap-2 font-body text-label-lg text-dark-on-surface-variant">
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
  return (
    <section aria-labelledby="clients-title" className="border-b border-white/10 bg-dark-surface-container-lowest/70">
      <Container className="flex flex-col justify-between gap-6 py-7 lg:flex-row lg:items-center">
        <h2 id="clients-title" className="shrink-0 font-body text-label-lg text-dark-on-surface">
          Ils nous font confiance
        </h2>
        <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-4 sm:grid-cols-4 lg:flex lg:flex-wrap lg:justify-end">
          {CLIENTS.map((c) => (
            <li key={c} className="font-display text-title-lg uppercase tracking-wide text-dark-on-surface/90">
              {c}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function MultiSite() {
  return (
    <section id="multi-etablissements" className="scroll-mt-28 py-16 lg:py-24">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-5">
          <div className="absolute -inset-6 rounded-full bg-brand-violet/20 blur-3xl" aria-hidden="true" />
          <div className={`relative rounded-panel p-3 ${glass}`}>
            <div className="relative h-72 overflow-hidden rounded-card">
              <Image
                src="/img/gallery (9).webp"
                alt="Façade d’un établissement filmée de nuit par l’équipe Vanity Corp"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { icon: MapPin, label: "Production locale" },
                { icon: RefreshCw, label: "Image cohérente" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-dark-surface-container/75 p-3">
                  <Icon aria-hidden="true" className="h-5 w-5 text-dark-primary" />
                  <span className="font-body text-label-md text-dark-on-surface">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-7">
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
          <div className={`flex flex-col gap-2 rounded-card p-5 ${glass}`}>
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
          <div className="pt-2">
            <PillLink href={ROUTES.accompagnement}>Découvrir notre accompagnement multi-établissements</PillLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
