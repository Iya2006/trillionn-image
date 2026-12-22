import type { Metadata } from "next";
import { DemoPage } from "@/components/contact/demo-page";

export const metadata: Metadata = {
  title: "Demander une démonstration",
  description:
    "BoutikFlow, OrdiveX ou SmartSchool : demandez une démonstration du logiciel de gestion de votre boutique, de votre pharmacie ou de votre école, avec TrillionX à Conakry.",
  alternates: { canonical: "/demonstration" },
};

export default function DemonstrationPage() {
  return <DemoPage />;
}
