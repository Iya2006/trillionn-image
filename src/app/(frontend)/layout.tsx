import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { site } from "@/config/site";
import { siteUrl } from "@/config/site-url";
import "./globals.css";

/** Titres et texte courant : une seule famille, comme un studio qui signe tout. */
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Sites web, applications, logiciels, automatisation et motion design`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    // Pas de « url » : chaque page partagée garde sa propre adresse (ici, toutes annonceraient l'accueil).
    // « ?v= » : à augmenter quand l'image change, sinon WhatsApp et Facebook gardent l'ancienne en mémoire.
    images: [{ url: "/og.png?v=5", width: 1200, height: 630, alt: "TrillionX. Faites décoller votre entreprise." }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/brand/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function FrontendLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior : défilement fluide pour les ancres, instantané lors d'un changement de page.
    <html lang={site.lang} className={instrumentSans.variable} data-scroll-behavior="smooth">
      <body id="haut">
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <WhatsAppFab />
      </body>
    </html>
  );
}
