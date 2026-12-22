"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { ChatIcon, CloseIcon, SparkIcon } from "@/components/ui/icons";
import { UniverseIcon } from "@/components/ui/universe-icon";
import { whatsappHref } from "@/config/site";
import { services } from "@/content/services";
import { universeVars } from "@/content/universes";
import type { StyleWithVars } from "@/lib/css";
import { sendContact } from "./contact-action";
import {
  BUDGET_OPTIONS,
  CONTACT_STEPS,
  CONTACT_STEP_OF,
  EMPTY_VALUES,
  FIELD_LABELS,
  GOAL_OPTIONS,
  LIMITS,
  REFERENCE_LABEL,
  SEVERAL_SERVICES,
  TIMELINE_OPTIONS,
  UNSURE_SERVICE,
  contactFields,
  messageFromValidity,
  projectRows,
  readValues,
  whatsappDraft,
  type ContactState,
  type ContactValues,
} from "./contact-schema";
import { useFieldErrors } from "./form-errors";
import {
  BotTrap,
  ChoiceGroup,
  ConsentField,
  FormAlert,
  FormDone,
  PersonFields,
  Recap,
  Shell,
  StepHead,
  WizardNav,
  WizardProgress,
  fieldAria,
  type Choice,
  type HeadingLevel,
} from "./form-parts";
import { focusField, useWizard } from "./use-wizard";

const INITIAL: ContactState = { status: "idle" };

const NEUTRAL: StyleWithVars = {
  "--u": "var(--nuit)",
  "--u-fg": "var(--blanc)",
  "--u-ink": "var(--nuit)",
  "--u-soft": "var(--givre)",
};

const SERVICE_CHOICES: Choice[] = [
  ...services.map((service) => ({
    value: service.title,
    detail: service.menu,
    media: <UniverseIcon universe={service.universe} />,
    style: universeVars(service.universe),
  })),
  {
    value: SEVERAL_SERVICES,
    detail: "Un logiciel et son film, un site et son application…",
    media: <SparkIcon />,
    style: NEUTRAL,
  },
  { value: UNSURE_SERVICE, detail: "Décrivez votre besoin, nous vous orientons.", media: <ChatIcon />, style: NEUTRAL },
];

const asChoices = (values: readonly string[]): Choice[] => values.map((value) => ({ value }));
const GOALS = asChoices(GOAL_OPTIONS);
const TIMELINES = asChoices(TIMELINE_OPTIONS);
const BUDGETS = asChoices(BUDGET_OPTIONS);

type ContactFormProps = {
  /** Préremplissage : le métier, et la réalisation dont le projet s'inspire (« Un projet similaire ? »). */
  initial?: { service?: string; reference?: string };
  level?: HeadingLevel;
};

/**
 * Le formulaire « Démarrer un projet », en trois étapes : le métier, le contexte (point de départ,
 * délai, budget, description), les coordonnées. Chaque étape est vérifiée avant de passer à la
 * suivante, avec les règles natives des champs ; on revient en arrière sans rien perdre. Le serveur
 * revérifie tout, et l'assistant affiche l'étape du premier champ qu'il a refusé.
 */
export function ContactForm({ initial, level = 3 }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(sendContact, INITIAL);
  const [seenId, setSeenId] = useState<number | null>(null);
  const [dismissedId, setDismissedId] = useState<number | null>(null);
  const [reference, setReference] = useState(initial?.reference ?? "");
  const [recap, setRecap] = useState<ContactValues | null>(null);

  const uid = useId();
  const startedRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const wizard = useWizard(CONTACT_STEPS.length, (form) => setRecap(readValues(new FormData(form))));
  const { formRef } = wizard;
  const { errors, setErrors, announcement, checkAll, reset, bind } = useFieldErrors({
    fields: contactFields,
    messageFor: messageFromValidity,
    labels: FIELD_LABELS,
    reveal: wizard.reveal,
  });

  const values = state.status === "invalid" || state.status === "error" ? state.values : EMPTY_VALUES;
  const sent = state.status === "sent" && state.id !== dismissedId;
  const stateId = state.status === "idle" ? null : state.id;

  // Nouvelle réponse du serveur : ses erreurs remplacent celles affichées, et l'étape de la première s'ouvre.
  if (stateId !== seenId) {
    setSeenId(stateId);
    setErrors(state.status === "invalid" ? state.errors : {});
    if (state.status === "sent") wizard.setStep(0);
    if (state.status === "invalid") {
      const first = contactFields.find((field) => state.errors[field]);
      if (first) wizard.setStep(CONTACT_STEP_OF[first]);
    }
  }

  // Après une réponse : le premier champ à corriger, la confirmation ou l'alerte reçoivent le focus.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = contactFields.find((field) => state.errors[field]);
      if (first) focusField(formRef.current, first);
    } else if (state.status === "sent") {
      doneRef.current?.focus();
    } else if (state.status === "error") {
      alertRef.current?.focus();
    }
  }, [state, formRef]);

  // Horodatage du formulaire affiché (piège à robots). Remis à chaque nouvel affichage.
  useEffect(() => {
    if (!sent && startedRef.current) startedRef.current.value = String(Date.now());
  }, [sent]);

  const onNext = () => wizard.next(checkAll);

  if (sent && state.status === "sent") {
    return (
      <FormDone
        title="Merci, votre demande est bien arrivée."
        text="Nous la lisons et revenons vers vous très vite, par téléphone ou par e-mail, pour en parler."
        delivered={state.delivered}
        again="Écrire une autre demande"
        onAgain={() => {
          setDismissedId(state.id);
          setReference("");
          setRecap(null);
          reset();
          wizard.reset();
        }}
        level={level}
        titleRef={doneRef}
      />
    );
  }

  const step = (index: number) => ({
    className: "wz-step",
    "data-step": index,
    "data-active": index === wizard.step ? "" : undefined,
  });
  const count = CONTACT_STEPS.length;

  return (
    <form
      ref={formRef}
      className="cf wz"
      data-dir={wizard.direction}
      action={formAction}
      onSubmit={(event) => wizard.onSubmit(event, onNext)}
      onKeyDown={(event) => wizard.onKeyDown(event, onNext)}
      aria-label="Démarrer un projet"
    >
      <WizardProgress steps={CONTACT_STEPS} current={wizard.step} />

      <div {...step(0)}>
        <StepHead
          id={`${uid}-step0`}
          index={0}
          count={count}
          title={
            <>
              Que <span className="whitespace-nowrap">voulez-vous</span> construire&#8239;?
            </>
          }
          level={level}
        />
        {reference && (
          <p className="wz-ref">
            <span>
              {REFERENCE_LABEL} <strong>{reference}</strong>
            </span>
            <button type="button" className="wz-ref-remove" onClick={() => setReference("")}>
              <CloseIcon />
              <span className="sr-only">Retirer cette référence</span>
            </button>
          </p>
        )}
        <ChoiceGroup
          id={`${uid}-service`}
          name="service"
          options={SERVICE_CHOICES}
          variant="cards"
          labelledBy={`${uid}-step0`}
          required
          defaultValue={values.service || initial?.service}
          error={errors.service}
          bind={bind}
        />
        <input type="hidden" name="reference" value={reference} />
      </div>

      <div {...step(1)}>
        <StepHead id={`${uid}-step1`} index={1} count={count} title="Parlez-nous du projet." level={level} />
        <ChoiceGroup
          id={`${uid}-goal`}
          name="goal"
          options={GOALS}
          variant="chips"
          legend="Votre point de départ"
          optional
          defaultValue={values.goal}
          error={errors.goal}
          bind={bind}
        />
        <ChoiceGroup
          id={`${uid}-timeline`}
          name="timeline"
          options={TIMELINES}
          variant="chips"
          legend={"Pour quand\u202F?"}
          optional
          defaultValue={values.timeline}
          error={errors.timeline}
          bind={bind}
        />
        <ChoiceGroup
          id={`${uid}-budget`}
          name="budget"
          options={BUDGETS}
          variant="chips"
          legend="Budget envisagé"
          optional
          defaultValue={values.budget}
          error={errors.budget}
          bind={bind}
        />
        <Shell
          id={`${uid}-message`}
          label="Votre projet en quelques lignes"
          hint="Votre activité, ce que vous voulez construire, ce qui vous prend trop de temps aujourd’hui."
          error={errors.message}
        >
          <textarea
            {...fieldAria(uid, "message", errors.message, true)}
            {...bind}
            className="cf-input cf-textarea"
            rows={4}
            required
            minLength={LIMITS.message.min}
            maxLength={LIMITS.message.max}
            defaultValue={values.message}
          />
        </Shell>
      </div>

      <div {...step(2)}>
        <StepHead id={`${uid}-step2`} index={2} count={count} title={"Comment vous joindre\u202F?"} level={level} />
        {recap && <Recap rows={projectRows({ ...recap, reference })} onEdit={() => wizard.go(0)} />}
        <div className="cf-grid">
          <PersonFields uid={uid} values={values} errors={errors} bind={bind} />
          <Shell id={`${uid}-company`} label="Entreprise" optional error={errors.company}>
            <input
              {...fieldAria(uid, "company", errors.company)}
              {...bind}
              className="cf-input"
              type="text"
              autoComplete="organization"
              enterKeyHint="send"
              maxLength={LIMITS.company.max}
              defaultValue={values.company}
            />
          </Shell>
        </div>
        <ConsentField uid={uid} values={values} errors={errors} bind={bind} />
      </div>

      <BotTrap startedRef={startedRef} />

      {/* Envoi impossible : la demande, déjà rédigée, peut partir sur WhatsApp. */}
      {state.status === "error" && (
        <FormAlert message={state.message} draftHref={whatsappHref(whatsappDraft(state.values))} alertRef={alertRef} />
      )}

      <WizardNav
        step={wizard.step}
        count={count}
        pending={pending}
        submitLabel="Envoyer ma demande"
        onBack={wizard.back}
        onNext={onNext}
      />

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </form>
  );
}
