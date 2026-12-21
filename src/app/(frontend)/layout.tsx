import type { Metadata, Viewport } from "next";
import { Gochi_Hand, Instrument_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { site } from "@/config/site";
import "./globals.css";

/** Titres et texte courant : une seule famille, comme un studio qui signe tout. */
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
});

/** Écriture à la main : notes et légendes des cartes du pied de page. Pas de préchargement,
    le navigateur la télécharge quand le pied de page approche. */
const gochiHand = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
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
    url: "/",
    images: ["/og.png"],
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
    <html lang={site.lang} className={`${instrumentSans.variable} ${gochiHand.variable}`} data-scroll-behavior="smooth">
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
