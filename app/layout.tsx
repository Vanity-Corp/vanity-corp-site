import type { Metadata } from "next";
import { Montserrat, Wix_Madefor_Display, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
// Sidebar is no longer rendered since the redesign; the component is kept in
// components/Sidebar.tsx in case it is needed again.
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { getSiteSettings, getArticles } from "@/lib/payload-cms";
import { ArticlesProvider } from "@/lib/articles-context";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

// Redesign typography ("Studio Glass" design system)
const display = Wix_Madefor_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vanitycorp.fr"),
  title: "Vanity Corp | Agence de communication à Massy, Essonne (91)",
  description:
    "Vanity Corp accompagne les entreprises et réseaux multi-établissements en Essonne et en Île-de-France : stratégie, social media, vidéo, photo, motion design et campagnes.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, articles] = await Promise.all([getSiteSettings(), getArticles()]);
  const gaId =
    settings?.analytics?.gaMeasurementId || process.env.GOOGLE_ANALYTICS || "";
  const hasArticles = articles.length > 0;

  return (
    <html lang="fr" className={`dark ${display.variable} ${body.variable}`}>
      <GoogleAnalytics GA_MEASUREMENT_ID={gaId} />

      <body className={montserrat.className}>
        <Navbar hasArticles={hasArticles} />
        <ArticlesProvider hasArticles={hasArticles}>{children}</ArticlesProvider>
      </body>
    </html>
  );
}
