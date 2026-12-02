import type { Metadata } from "next";

import HomePage from "@/components/home/HomePage";
import { cmsMetadata } from "@/lib/cmsMetadata";
import { getTeamMembers } from "@/lib/payload-cms";

const TITLE = "Vanity Corp | Agence de communication à Massy, Essonne (91)";
const DESCRIPTION =
  "Vanity Corp accompagne les entreprises et réseaux multi-établissements en Essonne et en Île-de-France : stratégie, social media, vidéo, photo, motion design et campagnes.";

// SEO metadata from the 'home' Page in the CMS (falls back to the SEO brief copy).
export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("home", {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: "/",
      siteName: "Vanity Corp",
      title: TITLE,
      description: DESCRIPTION,
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  });
}

// The previous home (components/home/HomeView.tsx) is kept in the repo but no
// longer rendered.
export default async function Home() {
  const team = await getTeamMembers();
  const members = team
    .filter((m) => m.name && m.position)
    .map((m) => ({ name: m.name, role: m.position as string }));

  return <HomePage team={members.length ? members : undefined} />;
}
