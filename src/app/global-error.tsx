"use client";

import { Incident } from "@/components/not-found/incident";
import type { StyleWithVars } from "@/lib/css";
import "./(frontend)/globals.css";

/** Dernier filet : la panne touche l'en-tête ou le pied de page, cette page remplace tout le document. Police du système. */
export default function GlobalErrorPage() {
  return (
    <html lang="fr" style={{ "--font-instrument": "system-ui" } as StyleWithVars}>
      <body>
        <title>Incident | TrillionX</title>
        <main className="nf-alone">
          <Incident />
        </main>
      </body>
    </html>
  );
}
