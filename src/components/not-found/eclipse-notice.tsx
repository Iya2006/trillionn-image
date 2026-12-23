import type { ReactNode } from "react";
import { Eclipse } from "./eclipse";

type EclipseNoticeProps = {
  /** Le titre en deux phrases ; la seconde est en bleu clair. */
  title: [string, string];
  text: ReactNode;
  /** Les boutons pour repartir. */
  children: ReactNode;
};

/** L'éclipse, ce qui s'est passé, et des chemins pour repartir : page introuvable et page en panne. */
export function EclipseNotice({ title, text, children }: EclipseNoticeProps) {
  return (
    <section className="nf" aria-labelledby="nf-title" data-fab-hide>
      <div className="wrap nf-grid">
        <Eclipse />
        <div>
          <h1 id="nf-title" className="nf-title">
            <span>{title[0]}</span> <span>{title[1]}</span>
          </h1>
          <p className="nf-text">{text}</p>
          <div className="nf-actions">{children}</div>
        </div>
      </div>
    </section>
  );
}
