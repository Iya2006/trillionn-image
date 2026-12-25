"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useFieldErrors } from "@/components/contact/form-errors";
import { BotTrap, ChoiceGroup, FormAlert, Shell, fieldAria } from "@/components/contact/form-parts";
import { focusAnswer, focusField } from "@/components/contact/use-wizard";
import { ArrowUpRightIcon, SpinnerIcon } from "@/components/ui/icons";
import { whatsappHref } from "@/config/site";
import { REVIEW_SUBJECTS, type ReviewSubject } from "@/content/reviews";
import { monthOf } from "@/lib/text";
import { sendReview } from "./review-action";
import { ReviewCard } from "./review-card";
import {
  EMPTY_REVIEW,
  REVIEW_LABELS,
  REVIEW_LIMITS,
  asPrinted,
  reviewFields,
  reviewMessageFromValidity,
  reviewWhatsappDraft,
  type ReviewState,
} from "./review-rules";
import type { VoiceLook } from "./review-voices";
import { SkyLight } from "./sky-light";
import { StarRating } from "./star-rating";

const INITIAL: ReviewState = { status: "idle" };
const SUBJECTS = REVIEW_SUBJECTS.map(({ key, label }) => ({ value: key, label }));

type ReviewFormProps = {
  /** Le fil d'Ariane de la page. */
  crumbs: ReactNode;
  title: readonly [string, string];
  lead: string;
  /** Le logiciel dont on vient, déjà choisi. */
  initialSubject?: ReviewSubject;
  /** La base de données est reliée : l'avis paraîtra sur le site après une relecture. */
  kept: boolean;
  /** Les couleurs de chaque sujet, pour montrer la carte telle qu'elle paraîtra. */
  looks: Record<ReviewSubject, VoiceLook>;
};

/**
 * La page « Donner votre avis », d'un seul tenant : la note devant le ciel, les mots sur la carte. La note fait
 * lever le jour : le ciel passe de la nuit à l'aube à mesure que les étoiles s'allument. Une fois l'avis envoyé,
 * il garde sa lumière, et le visiteur voit sa carte telle qu'elle paraîtra.
 */
export function ReviewForm({ crumbs, title, lead, initialSubject, kept, looks }: ReviewFormProps) {
  const [state, formAction, pending] = useActionState(sendReview, INITIAL);
  const [seenId, setSeenId] = useState<number | null>(null);
  const [dismissedId, setDismissedId] = useState<number | null>(null);
  const [length, setLength] = useState(0);

  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const { errors, setErrors, announcement, reset, bind } = useFieldErrors({
    fields: reviewFields,
    messageFor: reviewMessageFromValidity,
    labels: REVIEW_LABELS,
    reveal: (control) => focusField(formRef.current, control.name),
  });

  const values =
    state.status === "invalid" || state.status === "error" ? state.values : { ...EMPTY_REVIEW, subject: initialSubject ?? "" };
  const sent = state.status === "sent" && state.id !== dismissedId ? state : null;
  const stateId = state.status === "idle" ? null : state.id;

  // Nouvelle réponse du serveur : ses erreurs remplacent celles affichées.
  if (stateId !== seenId) {
    setSeenId(stateId);
    setErrors(state.status === "invalid" ? state.errors : {});
    setLength(values.comment.length);
  }

  // Une étoile choisie sur une autre page (/avis#note-4) est déjà allumée en arrivant ici. Aucun élément ne porte
  // cette ancre : Next laisserait la page à la hauteur où était la précédente, d'où le retour en haut.
  useEffect(() => {
    const note = /^#note-([1-5])$/.exec(window.location.hash)?.[1];
    if (!note) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    formRef.current?.querySelector<HTMLInputElement>(`input[name="rating"][value="${note}"]`)?.click();
  }, []);

  // Après une réponse : le premier champ à corriger, le merci ou l'alerte reçoivent le focus.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = reviewFields.find((field) => state.errors[field]);
      if (first) focusField(formRef.current, first);
    } else if (state.status === "sent") {
      focusAnswer(titleRef.current);
    } else if (state.status === "error") {
      focusAnswer(alertRef.current);
    }
  }, [state]);

  if (sent) {
    const { review } = sent;
    const printed = asPrinted(review);
    return (
      <section className="rv-night rv-sky" data-level={review.rating} aria-labelledby={`${uid}-title`} data-fab-hide>
        <SkyLight />
        <div className="wrap rv-desk">
          <div className="rv-side">
            {crumbs}
            <h1 id={`${uid}-title`} ref={titleRef} className="rv-title" tabIndex={-1}>
              <span>Merci, {printed.name}.</span> <span>C’est bien reçu.</span>
            </h1>
            <p className="rv-lead">
              {sent.kept
                ? "Nous le relisons, puis il paraît sur le site, exactement comme ici."
                : "Toute l’équipe va le lire. Merci d’avoir pris ce temps."}
            </p>
            {!sent.delivered && (
              <p className="rv-dev">Mode développement&#8239;: aucun e-&#8288;mail n’est parti, le lien de relecture est dans le terminal.</p>
            )}
            <div className="rv-actions">
              <Link className="btn btn-light" href="/realisations">
                Voir nos réalisations
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowUpRightIcon />
                </span>
              </Link>
              <button
                type="button"
                className="btn btn-veil"
                onClick={() => {
                  setDismissedId(sent.id);
                  setLength(0);
                  reset();
                }}
              >
                Donner un autre avis
              </button>
            </div>
          </div>
          <div className="rv-paper">
            <span className="rv-halo" aria-hidden="true" />
            <ReviewCard
              voice={{
                key: "envoye",
                subject: review.subject,
                ...printed,
                rating: review.rating,
                date: monthOf(new Date(sent.id)),
              }}
              look={looks[review.subject]}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rv-night rv-sky" aria-labelledby={`${uid}-title`} data-fab-hide>
      <SkyLight />
      <div className="wrap">
        <form ref={formRef} className="rv-desk" action={formAction} aria-labelledby={`${uid}-title`}>
          <div className="rv-side">
            {crumbs}
            <h1 id={`${uid}-title`} className="rv-title">
              <span>{title[0]}</span> <span>{title[1]}</span>
            </h1>
            <p className="rv-lead">{lead}</p>
            <StarRating id={`${uid}-rating`} defaultValue={values.rating} error={errors.rating} bind={bind} />
          </div>

          <div className="rv-paper">
            <span className="rv-halo" aria-hidden="true" />
            <div className="rv-card-form cf">
              <ChoiceGroup
                id={`${uid}-subject`}
                name="subject"
                options={SUBJECTS}
                variant="chips"
                legend={`${REVIEW_LABELS.subject}\u202f?`}
                required
                defaultValue={values.subject}
                error={errors.subject}
                bind={bind}
              />
              <div className="rv-comment">
                <Shell
                  id={`${uid}-comment`}
                  label={REVIEW_LABELS.comment}
                  hint="Ce qui vous a plu, ce qui a changé pour vous, ce qui peut encore être mieux."
                  error={errors.comment}
                >
                  <textarea
                    {...fieldAria(uid, "comment", errors.comment, true)}
                    {...bind}
                    onInput={(event) => setLength(event.currentTarget.value.length)}
                    className="cf-input cf-textarea"
                    rows={4}
                    required
                    minLength={REVIEW_LIMITS.comment.min}
                    maxLength={REVIEW_LIMITS.comment.max}
                    defaultValue={values.comment}
                  />
                </Shell>
                {length > 0 && (
                  <span className="rv-count" aria-hidden="true">
                    {length} / {REVIEW_LIMITS.comment.max}
                  </span>
                )}
              </div>
              <div className="cf-grid">
                <Shell id={`${uid}-name`} label={REVIEW_LABELS.name} error={errors.name}>
                  <input
                    {...fieldAria(uid, "name", errors.name)}
                    {...bind}
                    className="cf-input"
                    type="text"
                    autoComplete="name"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    required
                    minLength={REVIEW_LIMITS.name.min}
                    maxLength={REVIEW_LIMITS.name.max}
                    defaultValue={values.name}
                  />
                </Shell>
                <Shell id={`${uid}-profession`} label={REVIEW_LABELS.profession} error={errors.profession}>
                  <input
                    {...fieldAria(uid, "profession", errors.profession)}
                    {...bind}
                    className="cf-input"
                    type="text"
                    autoComplete="organization-title"
                    enterKeyHint="send"
                    placeholder="Pharmacienne, commerçant…"
                    required
                    minLength={REVIEW_LIMITS.profession.min}
                    maxLength={REVIEW_LIMITS.profession.max}
                    defaultValue={values.profession}
                  />
                </Shell>
              </div>

              <BotTrap />

              {/* Envoi impossible : l'avis, déjà rédigé, peut partir sur WhatsApp. */}
              {state.status === "error" && (
                <FormAlert
                  message={state.message}
                  draftHref={whatsappHref(reviewWhatsappDraft(state.values))}
                  alertRef={alertRef}
                />
              )}

              <div className="rv-send">
                <p className="rv-notice">
                  {kept
                    ? "Votre avis paraîtra sur le site après relecture, avec votre nom et votre profession."
                    : "Votre avis arrive à toute l’équipe. S’il paraît sur le site, ce sera avec votre nom et votre profession."}{" "}
                  <a href="/confidentialite" target="_blank">
                    Confidentialité
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </p>
                <button type="submit" className="btn btn-dark cf-submit" disabled={pending}>
                  {pending ? "Envoi en cours…" : "Envoyer mon avis"}
                  <span className="btn-arrow" aria-hidden="true">
                    {pending ? <SpinnerIcon /> : <ArrowUpRightIcon />}
                  </span>
                </button>
              </div>

              <p className="sr-only" aria-live="polite">
                {announcement}
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
