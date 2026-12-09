// Redesigned home page ("Studio Glass"). Server component; the interactive
// pieces (GSAP scroll choreography, tilt cards, glow cards, FAQ, Hub laptop)
// are small client islands under ./fx.
import { Footer } from "@/components/Footer";
import { CONTACT, SOCIALS } from "@/lib/site-nav";
import { MobileCta } from "./fx/MobileCta";
import { ScrollFx } from "./fx/ScrollFx";
import { FAQ, STATS, TEAM_FALLBACK, type TeamMember } from "./content";
import { ClientsStrip, Hero, MultiSite } from "./sections/Intro";
import { CaseStudies, Expertises, Method, VanityHub } from "./sections/Offer";
import { AboutTeam, FinalCta, LocalSeo, Sectors, StatsFaq, WhyVanity } from "./sections/Agency";

const SITE_URL = "https://vanitycorp.fr";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Vanity Corp",
      url: SITE_URL,
      logo: `${SITE_URL}/vanity_corp_Icon_color.png`,
      email: CONTACT.email,
      description:
        "Agence de communication et de production audiovisuelle basée à Massy, en Essonne (91), spécialisée dans l’accompagnement des réseaux multi-établissements.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Massy",
        postalCode: "91300",
        addressRegion: "Essonne",
        addressCountry: "FR",
      },
      areaServed: ["Massy", "Essonne", "Île-de-France", "France"],
      sameAs: Object.values(SOCIALS),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage({ team }: { team?: TeamMember[] }) {
  return (
    <div className="relative w-full overflow-x-clip bg-dark-surface font-body text-dark-on-surface antialiased selection:bg-brand-violet">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Ambient studio glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-[30%] h-[40rem] w-[40rem] rounded-full bg-brand-violet/10 blur-3xl" />
        <div className="absolute -right-32 top-[60%] h-[32.5rem] w-[32.5rem] rounded-full bg-brand-glow/10 blur-3xl" />
      </div>

      <ScrollFx>
      <main className="relative">
        <Hero />
        <ClientsStrip />
        <MultiSite />
        <Method />
        <Expertises />
        <CaseStudies />
        <VanityHub />
        <WhyVanity />
        <Sectors />
        <AboutTeam team={team && team.length ? team : TEAM_FALLBACK} />
        <StatsFaq stats={STATS} />
        <FinalCta />
        <LocalSeo />
      </main>
      </ScrollFx>

      <Footer />
      <MobileCta />
    </div>
  );
}
