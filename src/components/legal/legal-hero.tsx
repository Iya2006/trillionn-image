import Link from "next/link";

/** En-tête des pages légales : le fil d'Ariane, le titre et une phrase qui dit à quoi sert la page. */
export function LegalHero({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="pg-hero pg-hero--legal" aria-labelledby="pg-title" data-fab-hide>
      <div className="wrap">
        <nav className="crumbs" aria-label="Fil d’Ariane">
          <ol>
            <li>
              <Link href="/">Accueil</Link>
            </li>
            <li>
              <span aria-current="page">{title}</span>
            </li>
          </ol>
        </nav>
        <h1 id="pg-title" className="pg-title">
          <span>{title}</span>
        </h1>
        <p className="pg-lead">{lead}</p>
      </div>
    </section>
  );
}
