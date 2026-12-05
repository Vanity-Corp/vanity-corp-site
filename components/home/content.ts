// Home page copy (SEO/GEO brief "VANITY_HOMEPAGE_TEXTES_SEO_GEO_DEV").
// Kept in one place so it can later be moved to the CMS section by section.

export const HERO = {
  eyebrow: "Agence de communication à Massy · Essonne (91)",
  badge: "Réseaux multi-établissements · Île-de-France · France",
  titleLine1: "Votre équipe communication est au siège.",
  titleLead: "Votre marque, ",
  titleAccent: "elle, vit partout.",
  body: "Vanity Corp est une agence de communication et de production audiovisuelle basée à Massy, en Essonne. Nous accompagnons les entreprises, réseaux d’enseignes et organisations multi-établissements pour produire des contenus, coordonner leurs établissements et renforcer leur communication locale et nationale.",
  keywords: ["Stratégie", "Social Media", "Production vidéo", "Photo", "Motion Design", "Campagnes"],
};

// Client logos (public/brands). Shown in the auto-scrolling strip.
export const CLIENT_LOGOS: { name: string; src: string }[] = [
  { name: "LIFE", src: "/brands/Life.webp" },
  { name: "Avekapeti", src: "/brands/Avekapeti.webp" },
  { name: "Marionnaud", src: "/brands/Marionnaud.webp" },
  { name: "Fraikin", src: "/brands/Fraikin.webp" },
  { name: "École Ducasse", src: "/brands/Ecole Ducasse.webp" },
  { name: "Elektra Records", src: "/brands/Elektra.webp" },
  { name: "Wizbii", src: "/brands/Wizbii.webp" },
  { name: "Interfimo", src: "/brands/Interfimo.webp" },
  { name: "Fally Ipupa", src: "/brands/Fally Ipupa.webp" },
  { name: "Final Fantasy XIV", src: "/brands/Final Fantasy 14.webp" },
  { name: "CMI France", src: "/brands/CMI FRANCE.webp" },
  { name: "Arca Group Energy", src: "/brands/Arca-group-energy.webp" },
  { name: "Hawaya", src: "/brands/Hawaya.webp" },
  { name: "Cloud B", src: "/brands/Cloud B .webp" },
  { name: "Baby To Love", src: "/brands/Baby To love.webp" },
  { name: "BTL Diffusion", src: "/brands/BTL DIFFUSION.webp" },
  { name: "Little Big Friends", src: "/brands/Little Big Friends.webp" },
  { name: "CMDA", src: "/brands/CMDA.webp" },
  { name: "Le Business Club", src: "/brands/Business club.webp" },
  { name: "Douceur & Élégance", src: "/brands/Douceur et Elegance.webp" },
  { name: "Karakter Architects", src: "/brands/Karakter Arichtect.webp" },
  { name: "Legal Euro Corporate", src: "/brands/Legal Euro Corp.webp" },
  { name: "OSS Serrurerie", src: "/brands/OSS SERRURIE.webp" },
  { name: "Piatto", src: "/brands/piatto.webp" },
  { name: "Soussana", src: "/brands/Soussana.webp" },
];

export const METHOD_STEPS = [
  { title: "Centraliser", text: "Priorités du siège, briefs, calendrier éditorial et validations." },
  { title: "Produire", text: "Tournages, photos, interviews, événements et contenus dans vos établissements." },
  { title: "Transformer", text: "Montage, motion design, graphisme, formats réseaux sociaux et Ads." },
  { title: "Déployer", text: "Des contenus adaptés à votre réseau et aux besoins de chaque établissement." },
  { title: "Piloter", text: "Une vision claire sur les contenus, productions, validations et publications." },
];

export const CASES = [
  {
    name: "BattleKart",
    tag: "Réseau de loisirs · plusieurs centres",
    text: "Production de contenus, tournages et communication locale pour faire vivre plusieurs établissements.",
    // TODO: replace with a real BattleKart shoot photo.
    image: null as string | null,
    alt: "",
  },
  {
    name: "Avekapeti",
    tag: "Traiteur B2B",
    text: "Stratégie éditoriale, production vidéo, photo et contenus commerciaux pour développer la visibilité de la marque.",
    // TODO: replace with a real Avekapeti shoot photo.
    image: null as string | null,
    alt: "",
  },
  {
    name: "LIFE",
    tag: "ONG · France & international",
    text: "Campagnes, documentaires, événements et contenus produits au plus près du terrain.",
    image: "/img/combo360.webp",
    alt: "Tournage d’un atelier cuisine avec l’équipe de l’ONG LIFE",
  },
];

export const HUB_FEATURES = [
  "Planning partagé",
  "Suivi des productions",
  "Validations simplifiées",
  "Déclinaisons par établissement",
  "Reporting réseau",
];

export const WHY = [
  "Une équipe pluridisciplinaire",
  "Une production directement sur le terrain",
  "Une organisation pensée pour les réseaux",
  "Un interlocuteur central pour coordonner vos contenus",
];

export type TeamMember = { name: string; role: string };

// Fallback when the CMS has no team members. Only list people active at launch.
export const TEAM_FALLBACK: TeamMember[] = [
  { name: "Yanis", role: "Direction & Création" },
  { name: "Kenza", role: "Cheffe de projet" },
  { name: "Iuventin", role: "Montage & Motion" },
  { name: "Yassine", role: "Réalisation" },
  { name: "Anaïs", role: "Social Media" },
  { name: "2K", role: "Photographie" },
];

export type Stat = { value: string; label: string };

// Only publish verified figures (SEO brief §14). Empty = section hidden.
export const STATS: Stat[] = [];

export const FAQ = [
  {
    q: "Comment organiser la communication de plusieurs établissements ?",
    a: "Une communication multi-établissements efficace repose sur une stratégie centrale, un calendrier commun, une production de contenus locale et un système de validation clair. Vanity Corp accompagne les équipes communication dans cette organisation, de la production sur le terrain jusqu’au déploiement des contenus.",
  },
  {
    q: "Quelle agence de communication choisir en Essonne ?",
    a: "Pour une entreprise située en Essonne, le choix d’une agence dépend notamment de sa capacité à comprendre les enjeux locaux, à produire rapidement des contenus et à accompagner la stratégie sur la durée. Vanity Corp est basée à Massy et intervient auprès d’entreprises et d’organisations en Essonne, en Île-de-France et partout en France.",
  },
  {
    q: "Vanity intervient-elle partout en Île-de-France ?",
    a: "Oui. Depuis notre base à Massy, nous intervenons dans toute l’Essonne et plus largement en Île-de-France, notamment pour des tournages, shootings, interviews, événements et productions de contenus.",
  },
  {
    q: "Peut-on faire appel à Vanity uniquement pour une production audiovisuelle ?",
    a: "Oui. Vanity Corp peut intervenir ponctuellement pour un tournage, une vidéo, un shooting photo, du montage ou du motion design, sans engagement sur un accompagnement global.",
  },
  {
    q: "Comment fonctionne un accompagnement communication multi-établissements ?",
    a: "Vanity centralise les priorités du siège, organise les besoins des établissements, produit les contenus nécessaires, les décline selon les canaux et assure le suivi des validations et publications.",
  },
];
