"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { BrandIcon } from "@/components/ui/brand-icons";
import { AlertIcon, ArrowUpRightIcon, CheckIcon, SpinnerIcon } from "@/components/ui/icons";
import { whatsappHref } from "@/config/site";
import { sendContact } from "./contact-action";
import {
  BUDGET_OPTIONS,
  EMAIL_PATTERN,
  EMPTY_VALUES,
  FIELD_LABELS,
  LIMITS,
  PHONE_PATTERN,
  SERVICE_OPTIONS,
  contactFields,
  messageFromValidity,
  whatsappDraft,
  type ContactErrors,
  type ContactField,
  type ContactState,
} from "./contact-schema";

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const INITIAL: ContactState = { status: "idle" };

function isField(name: string): name is ContactField {
  return (contactFields as readonly string[]).includes(name);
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
function Shell({ id, label, optional, hint, error, wide, children }: ShellProps) {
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
      {error && (
        <p className="cf-error" id={`${id}-error`}>
          <AlertIcon />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Le formulaire de contact.
 * Vérification dans le navigateur avec les règles natives (required, type, longueurs, motif) :
 * l'erreur d'un champ s'affiche quand on le quitte après l'avoir modifié, s'efface dès qu'il est
 * corrigé, et un envoi incomplet amène sur le premier champ à corriger. Le serveur revérifie tout.
 * Les champs gardent leur contenu si le serveur renvoie une erreur.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, INITIAL);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [seenId, setSeenId] = useState<number | null>(null);
  const [dismissedId, setDismissedId] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const uid = useId();
  const startedRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const dirty = useRef(new Set<string>());
  const focusedThisSubmit = useRef(false);
  const announceTimer = useRef(0);

  const idOf = (field: ContactField) => `${uid}-${field}`;
  const values = state.status === "invalid" || state.status === "error" ? state.values : EMPTY_VALUES;
  const sent = state.status === "sent" && state.id !== dismissedId;
  const stateId = state.status === "idle" ? null : state.id;
  // Envoi impossible : la demande, déjà rédigée, peut partir sur WhatsApp.
  const draftHref = state.status === "error" ? whatsappHref(whatsappDraft(state.values)) : "";

  // Nouvelle réponse du serveur : ses erreurs remplacent celles affichées.
  if (stateId !== seenId) {
    setSeenId(stateId);
    setErrors(state.status === "invalid" ? state.errors : {});
  }

  // Après une réponse : le premier champ à corriger, la confirmation ou l'alerte reçoivent le focus.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = contactFields.find((field) => state.errors[field]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
    } else if (state.status === "sent") {
      successRef.current?.focus();
    } else if (state.status === "error") {
      alertRef.current?.focus();
    }
  }, [state, uid]);

  // Horodatage du formulaire affiché (piège à robots). Remis à chaque nouvel affichage.
  useEffect(() => {
    if (!sent && startedRef.current) startedRef.current.value = String(Date.now());
  }, [sent]);

  useEffect(() => () => window.clearTimeout(announceTimer.current), []);

  const check = (control: Control) => {
    if (!isField(control.name)) return undefined;
    const field = control.name;
    const message = messageFromValidity(field, control.validity);
    setErrors((previous) => (previous[field] === message ? previous : { ...previous, [field]: message }));
    return message;
  };

  const announce = (text: string) => {
    window.clearTimeout(announceTimer.current);
    setAnnouncement("");
    announceTimer.current = window.setTimeout(() => setAnnouncement(text), 500);
  };

  /** Saisie : le champ devient « modifié » ; s'il était en erreur, l'erreur disparaît dès qu'il est correct. */
  const onEdit = (event: SyntheticEvent<Control>) => {
    const control = event.currentTarget;
    dirty.current.add(control.name);
    if (isField(control.name) && errors[control.name]) check(control);
  };

  /** Sortie d'un champ modifié : on le vérifie, et l'erreur est annoncée aux lecteurs d'écran. */
  const onBlur = (event: SyntheticEvent<Control>) => {
    const control = event.currentTarget;
    if (!dirty.current.has(control.name)) return;
    const message = check(control);
    if (message && isField(control.name)) announce(`${FIELD_LABELS[control.name]}. ${message}`);
  };

  /** Envoi incomplet : le navigateur signale chaque champ invalide ; on affiche nos messages à la place de ses bulles. */
  const onInvalid = (event: SyntheticEvent<Control>) => {
    event.preventDefault();
    const control = event.currentTarget;
    dirty.current.add(control.name);
    check(control);
    if (!focusedThisSubmit.current) {
      focusedThisSubmit.current = true;
      control.focus();
      window.setTimeout(() => {
        focusedThisSubmit.current = false;
      }, 0);
    }
  };

  // onChange de React suit chaque frappe dans les champs texte, et chaque choix dans les listes et cases.
  const bind = { onChange: onEdit, onBlur, onInvalid };

  const describedBy = (field: ContactField, hint?: boolean) =>
    [hint && `${idOf(field)}-hint`, errors[field] && `${idOf(field)}-error`].filter(Boolean).join(" ") || undefined;

  const aria = (field: ContactField, hint?: boolean) => ({
    id: idOf(field),
    name: field,
    "aria-invalid": errors[field] ? ("true" as const) : ("false" as const),
    "aria-describedby": describedBy(field, hint),
  });

  if (sent && state.status === "sent") {
    return (
      <div className="cf-done">
        <span className="cf-done-icon" aria-hidden="true">
          <CheckIcon />
        </span>
        <h3 ref={successRef} className="cf-done-title" tabIndex={-1}>
          Merci, votre message est bien arrivé.
        </h3>
        <p className="cf-done-text">
          Nous le lisons et revenons vers vous très vite, par téléphone ou par e-mail, pour en parler.
        </p>
        {!state.delivered && (
          <p className="cf-done-dev">
            Mode développement&#8239;: le message n’a pas été transmis, aucune adresse de réception n’est encore
            configurée.
          </p>
        )}
        <button type="button" className="btn btn-line" onClick={() => setDismissedId(state.id)}>
          Écrire un autre message
        </button>
      </div>
    );
  }

  return (
    <form className="cf" action={formAction} aria-describedby={`${uid}-note`}>
      <p className="cf-note" id={`${uid}-note`}>
        Tous les champs sont obligatoires, sauf mention «&#8239;facultatif&#8239;».
      </p>

      <div className="cf-grid">
        <Shell id={idOf("name")} label="Nom complet" error={errors.name}>
          <input
            {...aria("name")}
            {...bind}
            className="cf-input"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            required
            minLength={LIMITS.name.min}
            maxLength={LIMITS.name.max}
            defaultValue={values.name}
          />
        </Shell>

        <Shell id={idOf("phone")} label="Téléphone ou WhatsApp" error={errors.phone}>
          <input
            {...aria("phone")}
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

        <Shell id={idOf("email")} label="E-mail" optional error={errors.email}>
          <input
            {...aria("email")}
            {...bind}
            className="cf-input"
            type="email"
            pattern={EMAIL_PATTERN}
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            maxLength={LIMITS.email.max}
            defaultValue={values.email}
          />
        </Shell>

        <Shell id={idOf("company")} label="Entreprise" optional error={errors.company}>
          <input
            {...aria("company")}
            {...bind}
            className="cf-input"
            type="text"
            autoComplete="organization"
            enterKeyHint="next"
            maxLength={LIMITS.company.max}
            defaultValue={values.company}
          />
        </Shell>

        <Shell id={idOf("service")} label="Ce dont vous avez besoin" optional error={errors.service}>
          <select {...aria("service")} {...bind} className="cf-input cf-select" defaultValue={values.service}>
            <option value="">Choisir un métier</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Shell>

        <Shell id={idOf("budget")} label="Budget envisagé" optional error={errors.budget}>
          <select {...aria("budget")} {...bind} className="cf-input cf-select" defaultValue={values.budget}>
            <option value="">Choisir une tranche</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Shell>

        <Shell
          id={idOf("message")}
          label="Votre projet"
          hint="Quelques lignes suffisent : votre activité, ce que vous voulez construire, votre délai."
          error={errors.message}
          wide
        >
          <textarea
            {...aria("message", true)}
            {...bind}
            className="cf-input cf-textarea"
            rows={5}
            required
            minLength={LIMITS.message.min}
            maxLength={LIMITS.message.max}
            defaultValue={values.message}
          />
        </Shell>
      </div>

      <div className="cf-field cf-field--wide">
        <div className="cf-check">
          <input
            {...aria("consent")}
            {...bind}
            className="cf-checkbox"
            type="checkbox"
            required
            defaultChecked={values.consent}
          />
          <label htmlFor={idOf("consent")}>
            J’accepte que TrillionX utilise ces informations pour me recontacter au sujet de ma demande.
          </label>
        </div>
        {errors.consent && (
          <p className="cf-error" id={`${idOf("consent")}-error`}>
            <AlertIcon />
            {errors.consent}
          </p>
        )}
        {/* Hors du libellé : un clic sur le lien ne coche pas la case. */}
        <p className="cf-privacy">
          Vos informations servent uniquement à vous répondre.{" "}
          <Link href="/confidentialite">Notre politique de confidentialité</Link>
        </p>
      </div>

      {/* Piège à robots : invisible et ignoré au clavier ; un humain ne le remplit jamais. */}
      <div className="cf-trap" aria-hidden="true">
        <label>
          Ne pas remplir
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" />

      {state.status === "error" && (
        <div ref={alertRef} className="cf-alert" role="alert" tabIndex={-1}>
          <AlertIcon />
          <div className="cf-alert-body">
            <p>{state.message}</p>
            {draftHref && (
              <a className="cf-alert-action" href={draftHref} target="_blank" rel="noopener noreferrer">
                <BrandIcon name="whatsapp" />
                Envoyer ce message sur WhatsApp
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="cf-submit-row">
        <button type="submit" className="btn btn-dark cf-submit" disabled={pending}>
          {pending ? "Envoi en cours…" : "Envoyer ma demande"}
          <span className="btn-arrow" aria-hidden="true">
            {pending ? <SpinnerIcon /> : <ArrowUpRightIcon />}
          </span>
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </form>
  );
}
