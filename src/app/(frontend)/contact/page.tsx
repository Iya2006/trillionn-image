import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Un site, une application, un logiciel de gestion, une automatisation ou un film : décrivez votre projet à TrillionX, studio digital à Conakry.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
