"use client";

import { useRef, type PointerEvent } from "react";
import type { FieldBind } from "@/components/contact/form-errors";
import { FieldError } from "@/components/contact/form-parts";
import { RATING_WORDS, REVIEW_RATINGS, starCount } from "@/content/reviews";
import type { StyleWithVars } from "@/lib/css";
import { REVIEW_LABELS } from "./review-rules";
import { Star } from "./stars";

type StarRatingProps = { id: string; defaultValue: string; error?: string; bind: FieldBind };

/**
 * La note : cinq vrais boutons radio (clavier, lecteurs d'écran), dessinés en étoiles. On touche une étoile, ou on
 * glisse le doigt de l'une à l'autre. Les étoiles allumées, le mot qui dit la note et la lumière du ciel suivent
 * le bouton coché, dans la feuille de style : cela marche avant même l'arrivée du script (reviews.css).
 */
export function StarRating({ id, defaultValue, error, bind }: StarRatingProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  /** Le doigt (ou la souris, bouton enfoncé) glisse sur la rangée : la note suit, sans attendre qu'il se lève. */
  const onPointerMove = (event: PointerEvent) => {
    const row = rowRef.current;
    if (!row || event.buttons === 0) return;
    const { left, width } = row.getBoundingClientRect();
    const reached = Math.min(5, Math.max(1, Math.ceil(((event.clientX - left) / width) * 5)));
    const input = row.querySelector<HTMLInputElement>(`input[value="${reached}"]`);
    // Un vrai clic : le navigateur coche le bouton et prévient le formulaire, comme si on l'avait touché.
    if (input && !input.checked) input.click();
  };

  return (
    <fieldset
      className="rv-rate wz-group"
      role="radiogroup"
      aria-required="true"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend className="sr-only">{REVIEW_LABELS.rating}</legend>
      <div ref={rowRef} className="rv-row" onPointerMove={onPointerMove}>
        {REVIEW_RATINGS.map((value) => (
          <label key={value} className="rv-star" style={{ "--n": value } as StyleWithVars}>
            <input
              type="radio"
              name="rating"
              value={value}
              required
              defaultChecked={String(value) === defaultValue}
              aria-label={`${starCount(value)} sur 5, ${RATING_WORDS[value].toLowerCase()}`}
              onChange={bind.onChange}
              onBlur={bind.onBlur}
              onInvalid={bind.onInvalid}
            />
            <Star />
          </label>
        ))}
      </div>
      {/* Le nom de chaque bouton dit déjà ce mot aux lecteurs d'écran. */}
      <div className="rv-words" aria-hidden="true">
        <span style={{ "--n": 0 } as StyleWithVars}>{REVIEW_LABELS.rating}</span>
        {REVIEW_RATINGS.map((value) => (
          <span key={value} style={{ "--n": value } as StyleWithVars}>
            {RATING_WORDS[value]}
          </span>
        ))}
      </div>
      <FieldError id={id} error={error} />
    </fieldset>
  );
}
