"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { BrandIcon } from "@/components/ui/brand-icons";
import { AlertIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, SpinnerIcon } from "@/components/ui/icons";
import type { StyleWithVars } from "@/lib/css";
import type { FieldBind } from "./form-errors";
import { BOT_FIELDS, EMAIL_PATTERN, PERSON_LIMITS, PHONE_PATTERN } from "./form-rules";

/**
 * Les pièces communes aux deux assistants (« Démarrer un projet » et « Demander une démonstration ») :
 * les champs, les choix en cartes ou en pastilles, la progression et la navigation entre les étapes.
 */

/** Le niveau du titre des étapes : h2 si la page n'a que son h1 au-dessus, h3 sous le titre d'une section. */
export type HeadingLevel = 2 | 3;

const HEADINGS = { 2: "h2", 3: "h3" } as const;

/** Les attributs d'un champ : son identifiant, son nom, son état et ce qui le décrit (aide, erreur). */
export function fieldAria(uid: string, field: string, error?: string, hint?: boolean) {
  const id = `${uid}-${field}`;
  return {
    id,
    name: field,
    "aria-invalid": error ? ("true" as const) : ("false" as const),
    "aria-describedby": [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
  };
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p className="cf-error" id={`${id}-error`}>
      <AlertIcon />
      {error}
    </p>
  );
}

type ShellProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
};

/** Un champ : l'étiquette au-dessus, une aide éventuelle, la saisie, puis le message d'erreur s'il y en a un. */
export function Shell({ id, label, optional, hint, error, wide, children }: ShellProps) {
  return (
    <div className={`cf-field${wide ? " cf-field--wide" : ""}`}>
      <label className="cf-label" htmlFor={id}>
        {label}
        {optional && <span className="cf-optional"> (facultatif)</span>}
      </label>
      {hint && (
        <p className="cf-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

export type Choice = {
  value: string;
  /** Le texte affiché, si la valeur envoyée est un code. */
  label?: string;
  detail?: string;
  /** Une icône ou une image, au début de la carte. */
  media?: ReactNode;
  style?: StyleWithVars;
};

type ChoiceGroupProps = {
  id: string;
  name: string;
  options: readonly Choice[];
  /** « cards » : cartes à icône ; « products » : cartes à image ; « chips » : pastilles d'une ligne. */
  variant: "cards" | "products" | "chips";
  /** La question, au-dessus des pastilles. Sans question, « labelledBy » désigne le titre de l'étape. */
  legend?: string;
  labelledBy?: string;
  optional?: boolean;
  required?: boolean;
  defaultValue?: string;
  onSelect?: (value: string) => void;
  error?: string;
  bind: FieldBind;
};

/** Un choix unique : de vrais boutons radio (flèches du clavier, lecteurs d'écran), dessinés en cartes ou en pastilles. */
export function ChoiceGroup({
  id,
  name,
  options,
  variant,
  legend,
  labelledBy,
  optional,
  required,
  defaultValue,
  onSelect,
  error,
  bind,
}: ChoiceGroupProps) {
  const describedBy = error ? `${id}-error` : undefined;
  const choices = (
    <div className={`wz-options wz-options--${variant}`}>
      {options.map((option) => (
        <label key={option.value} className="wz-option" style={option.style}>
          <input
            type="radio"
            className="wz-radio"
            name={name}
            value={option.value}
            required={required}
            defaultChecked={option.value === defaultValue}
            onChange={(event) => {
              bind.onChange(event);
              onSelect?.(option.value);
            }}
            onBlur={bind.onBlur}
            onInvalid={bind.onInvalid}
          />
          {option.media && (
            <span className="wz-option-media" aria-hidden="true">
              {option.media}
            </span>
          )}
          <span className="wz-option-text">
            <span className="wz-option-label">{option.label ?? option.value}</span>
            {option.detail && <span className="wz-option-detail">{option.detail}</span>}
          </span>
          <span className="wz-option-check" aria-hidden="true">
            <CheckIcon />
          </span>
        </label>
      ))}
    </div>
  );

  if (!legend) {
    return (
      <div
        className="wz-group"
        role="radiogroup"
        aria-labelledby={labelledBy}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      >
        {choices}
        <FieldError id={id} error={error} />
      </div>
    );
  }

  return (
    <fieldset
      className="wz-group"
      role="radiogroup"
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
    >
      <legend className="cf-label">
        {legend}
        {optional && <span className="cf-optional"> (facultatif)</span>}
      </legend>
      {choices}
      <FieldError id={id} error={error} />
    </fieldset>
  );
}

type StepHeadProps = {
  id: string;
  index: number;
  count: number;
  title: ReactNode;
  lead?: string;
  level: HeadingLevel;
};

/** Le titre d'une étape : il reçoit le focus quand l'étape s'affiche, et annonce où l'on en est. */
export function StepHead({ id, index, count, title, lead, level }: StepHeadProps) {
  const Heading = HEADINGS[level];
  return (
    <div className="wz-head">
      <Heading id={id} className="wz-title" tabIndex={-1} data-step-heading="">
        <span className="sr-only">
          Étape {index + 1} sur {count}&#8239;:{" "}
        </span>
        {title}
      </Heading>
      {lead && <p className="wz-lead">{lead}</p>}
    </div>
  );
}

/** Où l'on en est : une barre aux couleurs des six métiers, et le nom des étapes. */
export function WizardProgress({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <div className="wz-progress">
      <span className="wz-track" aria-hidden="true">
        <span className="wz-fill" style={{ "--wz-p": (current + 1) / steps.length } as StyleWithVars} />
      </span>
      <ol className="wz-steps" role="list" aria-label="Étapes de la demande">
        {steps.map((label, index) => {
          const state = index < current ? "done" : index === current ? "current" : "next";
          return (
            <li key={label} className="wz-stepname" data-state={state} aria-current={state === "current" ? "step" : undefined}>
              <span className="wz-num" aria-hidden="true">
                {state === "done" ? <CheckIcon /> : index + 1}
              </span>
              <span className="wz-stepname-text">{label}</span>
              {state === "done" && <span className="sr-only"> (terminée)</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type WizardNavProps = {
  step: number;
  count: number;
  pending: boolean;
  submitLabel: string;
  onBack: () => void;
  onNext: () => void;
};

/** « Retour », « Continuer », puis l'envoi à la dernière étape. Sans JavaScript, seul l'envoi s'affiche. */
export function WizardNav({ step, count, pending, submitLabel, onBack, onNext }: WizardNavProps) {
  const last = step === count - 1;
  return (
    <div className="wz-nav">
      <button type="button" className="btn-link wz-back" hidden={step === 0} disabled={pending} onClick={onBack}>
        <ArrowRightIcon />
        Retour
      </button>
      <button type="button" className="btn btn-dark cf-submit wz-next" hidden={last} onClick={onNext}>
        Continuer
        <span className="btn-arrow" aria-hidden="true">
          <ArrowRightIcon />
        </span>
      </button>
      <button type="submit" className="btn btn-dark cf-submit wz-submit" data-active={last ? "" : undefined} disabled={pending}>
        {pending ? "Envoi en cours…" : submitLabel}
        <span className="btn-arrow" aria-hidden="true">
          {pending ? <SpinnerIcon /> : <ArrowUpRightIcon />}
        </span>
      </button>
    </div>
  );
}

/** Rappel des choix déjà faits, sur la dernière étape, avec un retour pour les changer. */
export function Recap({ rows, onEdit }: { rows: { label: string; value: string }[]; onEdit: () => void }) {
  if (rows.length === 0) return null;
  return (
    <div className="wz-recap">
      <div className="wz-recap-head">
        <p>Votre demande</p>
        <button type="button" className="btn-link wz-recap-edit" onClick={onEdit}>
          Modifier<span className="sr-only"> vos réponses</span>
        </button>
      </div>
      <dl>
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

type PersonValues = { name: string; phone: string; email: string; consent: boolean };
type PersonErrors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;
type PersonProps = { uid: string; values: PersonValues; errors: PersonErrors; bind: FieldBind };

/** Le nom, le téléphone et l'e-mail (facultatif) : les mêmes dans les deux formulaires. « wideEmail » : sur toute la ligne. */
export function PersonFields({ uid, values, errors, bind, wideEmail }: PersonProps & { wideEmail?: boolean }) {
  return (
    <>
      <Shell id={`${uid}-name`} label="Nom complet" error={errors.name}>
        <input
          {...fieldAria(uid, "name", errors.name)}
          {...bind}
          className="cf-input"
          type="text"
          autoComplete="name"
          enterKeyHint="next"
          required
          minLength={PERSON_LIMITS.name.min}
          maxLength={PERSON_LIMITS.name.max}
          defaultValue={values.name}
        />
      </Shell>
      <Shell id={`${uid}-phone`} label="Téléphone ou WhatsApp" error={errors.phone}>
        <input
          {...fieldAria(uid, "phone", errors.phone)}
          {...bind}
          className="cf-input"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="next"
          required
          pattern={PHONE_PATTERN}
          defaultValue={values.phone}
        />
      </Shell>
      <Shell id={`${uid}-email`} label="E-mail" optional error={errors.email} wide={wideEmail}>
        <input
          {...fieldAria(uid, "email", errors.email)}
          {...bind}
          className="cf-input"
          type="email"
          pattern={EMAIL_PATTERN}
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          maxLength={PERSON_LIMITS.email.max}
          defaultValue={values.email}
        />
      </Shell>
    </>
  );
}

/** L'accord, et le lien vers la politique de confidentialité. */
export function ConsentField({ uid, values, errors, bind }: PersonProps) {
  const id = `${uid}-consent`;
  return (
    <div className="cf-field cf-field--wide">
      <div className="cf-check">
        <input
          {...fieldAria(uid, "consent", errors.consent)}
          {...bind}
          className="cf-checkbox"
          type="checkbox"
          required
          defaultChecked={values.consent}
        />
        <label htmlFor={id}>
          J’accepte que TrillionX utilise ces informations pour me recontacter au sujet de ma demande.
        </label>
      </div>
      <FieldError id={id} error={errors.consent} />
      {/* Hors du libellé : un clic sur le lien ne coche pas la case. Nouvel onglet : les réponses restent là. */}
      <p className="cf-privacy">
        Vos informations servent uniquement à vous répondre.{" "}
        <a href="/confidentialite" target="_blank">
          Notre politique de confidentialité
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      </p>
    </div>
  );
}

/**
 * Pièges à robots : un champ invisible, ignoré au clavier et par les gestionnaires de mots de passe, et le temps
 * passé sur le formulaire. Ce temps est mesuré du début à la fin par l'appareil du visiteur : comparer son
 * heure à celle du serveur ferait passer pour un robot un téléphone qui avance de quelques secondes.
 */
export function BotTrap() {
  const trapRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const form = trapRef.current?.form;
    if (!form) return;
    const shownAt = performance.now();
    // Au moment où le navigateur rassemble les réponses, on y joint le temps écoulé depuis l'affichage.
    const onFormData = (event: FormDataEvent) => {
      event.formData.set(BOT_FIELDS.elapsed, String(Math.round(performance.now() - shownAt)));
    };
    form.addEventListener("formdata", onFormData);
    return () => form.removeEventListener("formdata", onFormData);
  }, []);

  return (
    <div className="cf-trap" aria-hidden="true">
      <label>
        Ne pas remplir
        <input
          ref={trapRef}
          type="text"
          name={BOT_FIELDS.trap}
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore=""
          data-bwignore=""
          data-form-type="other"
          data-lpignore="true"
        />
      </label>
    </div>
  );
}

type FormAlertProps = {
  message: string;
  /** Le lien WhatsApp avec la demande déjà rédigée ; vide si le numéro manque. */
  draftHref: string;
  alertRef: RefObject<HTMLDivElement | null>;
};

/** Envoi impossible : ce qui s'est passé, et la demande prête à partir sur WhatsApp. */
export function FormAlert({ message, draftHref, alertRef }: FormAlertProps) {
  return (
    <div ref={alertRef} className="cf-alert" role="alert" tabIndex={-1}>
      <div className="cf-alert-text">
        <AlertIcon />
        <p>{message}</p>
      </div>
      {draftHref && (
        <a className="cf-alert-action" href={draftHref} target="_blank" rel="noopener noreferrer">
          <BrandIcon name="whatsapp" />
          Envoyer sur WhatsApp
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      )}
    </div>
  );
}

type FormDoneProps = {
  title: string;
  text: string;
  /** Faux en développement, quand aucune réception n'est configurée. */
  delivered: boolean;
  again: string;
  onAgain: () => void;
  level: HeadingLevel;
  titleRef: RefObject<HTMLHeadingElement | null>;
};

export function FormDone({ title, text, delivered, again, onAgain, level, titleRef }: FormDoneProps) {
  const Heading = HEADINGS[level];
  return (
    <div className="cf-done">
      <span className="cf-done-icon" aria-hidden="true">
        <CheckIcon />
      </span>
      <Heading ref={titleRef} className="cf-done-title" tabIndex={-1}>
        {title}
      </Heading>
      <p className="cf-done-text">{text}</p>
      {!delivered && (
        <p className="cf-done-dev">
          Mode développement&#8239;: la demande n’a pas été transmise, aucune adresse de réception n’est encore
          configurée.
        </p>
      )}
      <button type="button" className="btn btn-line" onClick={onAgain}>
        {again}
      </button>
    </div>
  );
}
