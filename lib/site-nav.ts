// Single source of truth for site navigation (Navbar + Footer).
//
// The SEO brief targets new URLs (/communication-multi-etablissements,
// /accompagnement-communication, /production-audiovisuelle, /studio, /agence,
// /contact). Those pages don't exist yet, so links point at the current routes
// or at home-page anchors. Update the hrefs here once the new pages ship.

export type NavLink = { label: string; href: string };

/** Expertise entries also carry what the mega menu shows (description + 3D illustration). */
export type ExpertiseLink = NavLink & { description: string; image: string };

export const ROUTES = {
  home: "/",
  multiSite: "/#multi-etablissements",
  accompagnement: "/accompagnement-strategique",
  production: "/audiovisuel",
  studio: "/studio-de-tournage",
  realisations: "/realisations",
  agence: "/#agence",
  contact: "/contactez-nous",
  blog: "/blog",
  legal: "/mentions-legales",
} as const;

export const EXPERTISE_LINKS: ExpertiseLink[] = [
  {
    label: "Communication multi-établissements",
    href: ROUTES.multiSite,
    description: "Une seule équipe pour faire vivre tout votre réseau",
    image: "/newicones/video production.png",
  },
  {
    label: "Accompagnement communication",
    href: ROUTES.accompagnement,
    description: "Stratégie, social media & campagnes",
    image: "/newicones/story board.png",
  },
  {
    label: "Production audiovisuelle",
    href: ROUTES.production,
    description: "Vidéo, photo & motion design",
    image: "/newicones/camera.png",
  },
];

// Top-level links shown after the "Expertise" dropdown.
export const MAIN_LINKS: NavLink[] = [
  { label: "Studio", href: ROUTES.studio },
  { label: "Réalisations", href: ROUTES.realisations },
  { label: "L’agence", href: ROUTES.agence },
];

export const PRIMARY_CTA: NavLink = {
  label: "Parler de votre réseau",
  href: ROUTES.contact,
};

export const CONTACT = {
  email: "contact@vanitycorp.fr",
  locality: "Massy (91) — Île-de-France",
};

export const SOCIALS = {
  instagram: "https://www.instagram.com/vanity.corp/",
  linkedin: "https://linkedin.com/company/vanity-corp",
  tiktok: "https://www.tiktok.com/@vanitycorp",
} as const;
