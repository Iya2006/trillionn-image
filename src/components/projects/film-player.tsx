"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CloseIcon } from "@/components/ui/icons";
import type { ProjectFilm } from "@/content/projects";
import type { StyleWithVars } from "@/lib/css";

type FilmPlayerProps = {
  film: ProjectFilm;
  /** Nom du produit : il titre la fenêtre. */
  name: string;
  /** Classe du bouton qui ouvre le film. */
  className: string;
  /** Contenu visible du bouton (image d'aperçu, pastille de lecture, libellé). */
  children: ReactNode;
};

/**
 * Un bouton qui ouvre le film d'une réalisation dans une fenêtre modale, avec le son.
 * La vidéo n'existe que pendant que la fenêtre est ouverte : rien n'est téléchargé avant le clic,
 * et la fermeture (bouton, Échap, clic à côté) arrête la lecture.
 */
export function FilmPlayer({ film, name, className, children }: FilmPlayerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  // Fermeture au clic à côté là où l'attribut closedby n'existe pas encore (Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    // On regarde la position du pointeur, pas la cible : la fenêtre est aussi la cible de ses propres marges.
    const outside = (event: PointerEvent) => {
      const box = dialog.getBoundingClientRect();
      return (
        event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
      );
    };
    let pressedOutside = false;
    const onDown = (event: PointerEvent) => {
      pressedOutside = outside(event);
    };
    // Appui et relâchement à côté : une sélection de texte qui finit sur le fond ne ferme rien.
    const onUp = (event: PointerEvent) => {
      if (pressedOutside && outside(event)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  // La vidéo vient d'être créée par le clic : on la lance, avec le son.
  useEffect(() => {
    if (!open) return;
    videoRef.current?.play().catch(() => {
      // Lecture refusée par le navigateur : les commandes de la vidéo restent à disposition.
    });
  }, [open]);

  const openFilm = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={openFilm}>
        {children}
      </button>

      <dialog
        ref={dialogRef}
        className="rl-dialog"
        closedby="any"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        style={{ "--ratio": `${film.width} / ${film.height}` } as StyleWithVars}
      >
        <div className="rl-dialog-bar">
          <h2 id={titleId} className="rl-dialog-title">
            {name}, le film <span className="rl-dialog-time">{film.duration}</span>
          </h2>
          <form method="dialog">
            <button type="submit" className="rl-dialog-close" aria-label="Fermer le film">
              <CloseIcon />
            </button>
          </form>
        </div>
        <div className="rl-dialog-media">
          {open && (
            <video
              ref={videoRef}
              src={film.src}
              poster={film.poster}
              width={film.width}
              height={film.height}
              controls
              playsInline
              preload="auto"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
