"use client";

import Image from "next/image";
import { useActionState, useEffect, useId, useRef, useState } from "react";
import { whatsappHref } from "@/config/site";
import type { ProjectShot } from "@/content/projects";
import { sendDemo } from "./demo-action";
import {
  DEMO_LABELS,
  DEMO_LIMITS,
  DEMO_PRODUCTS,
  DEMO_STEPS,
  DEMO_STEP_OF,
  EMPTY_DEMO,
  PLACE_OPTIONS,
  SLOT_OPTIONS,
  demoFields,
  demoMessageFromValidity,
  demoRequestRows,
  demoWhatsappDraft,
  isDemoProduct,
  readDemoValues,
  type DemoState,
  type DemoValues,
} from "./demo-schema";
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

const INITIAL: DemoState = { status: "idle" };

const asChoices = (values: readonly string[]): Choice[] => values.map((value) => ({ value }));
const PLACES = asChoices(PLACE_OPTIONS);
const SLOTS = asChoices(SLOT_OPTIONS);

/** Un logiciel proposé en démonstration (fiche de src/content/projects.ts). */
export type DemoProductCard = { slug: string; name: string; sector: string; shot?: ProjectShot };

type DemoFormProps = {
  products: DemoProductCard[];
  /** Le logiciel choisi d'avance, quand on vient de sa page. */
  initialProduct?: string;
  level?: HeadingLevel;
};

/**
 * Le formulaire « Demander une démonstration », en trois étapes : le logiciel, l'activité (ses
 * questions suivent le logiciel choisi), les coordonnées. Même mécanique que « Démarrer un projet »,
 * mais aucune question de budget : seulement ce qu'il faut pour préparer le rendez-vous.
 */
export function DemoForm({ products, initialProduct = "", level = 2 }: DemoFormProps) {
  const [state, formAction, pending] = useActionState(sendDemo, INITIAL);
  const [seenId, setSeenId] = useState<number | null>(null);
  const [dismissedId, setDismissedId] = useState<number | null>(null);
  /** Le logiciel choisi : les questions de la deuxième étape en dépendent. */
  const [product, setProduct] = useState(initialProduct);
  const [recap, setRecap] = useState<DemoValues | null>(null);

  const uid = useId();
  const startedRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const wizard = useWizard(DEMO_STEPS.length, (form) => setRecap(readDemoValues(new FormData(form))));
  const { formRef } = wizard;
  const { errors, setErrors, announcement, checkAll, reset, bind } = useFieldErrors({
    fields: demoFields,
    messageFor: demoMessageFromValidity,
    labels: DEMO_LABELS,
    reveal: wizard.reveal,
  });

  const values = state.status === "invalid" || state.status === "error" ? state.values : EMPTY_DEMO;
  const sent = state.status === "sent" && state.id !== dismissedId;
  const stateId = state.status === "idle" ? null : state.id;
  const questions = isDemoProduct(product) ? DEMO_PRODUCTS[product] : null;
  const nameOf = (slug: string) => products.find((item) => item.slug === slug)?.name ?? "";

  // Nouvelle réponse du serveur : ses erreurs remplacent celles affichées, et l'étape de la première s'ouvre.
  if (stateId !== seenId) {
    setSeenId(stateId);
    setErrors(state.status === "invalid" ? state.errors : {});
    if (state.status === "sent") wizard.setStep(0);
    if (state.status === "invalid") {
      const first = demoFields.find((field) => state.errors[field]);
      if (first) wizard.setStep(DEMO_STEP_OF[first]);
    }
  }

  // Après une réponse : le premier champ à corriger, la confirmation ou l'alerte reçoivent le focus.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = demoFields.find((field) => state.errors[field]);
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
    const name = nameOf(state.product);
    return (
      <FormDone
        title="Merci, votre demande est bien arrivée."
        text={`Nous vous rappelons très vite pour fixer le rendez-vous et vous présenter ${name || "le logiciel"}.`}
        delivered={state.delivered}
        again="Demander une autre démonstration"
        onAgain={() => {
          setDismissedId(state.id);
          setProduct(initialProduct);
          setRecap(null);
          reset();
          wizard.reset();
        }}
        level={level}
        titleRef={doneRef}
      />
    );
  }

  const choices: Choice[] = products.map((item) => ({
    value: item.slug,
    label: item.name,
    detail: item.sector,
    media: item.shot && (
      <Image src={item.shot.src} alt="" width={item.shot.width} height={item.shot.height} sizes="(width >= 40rem) 14rem, 6rem" />
    ),
  }));
  const step = (index: number) => ({
    className: "wz-step",
    "data-step": index,
    "data-active": index === wizard.step ? "" : undefined,
  });
  const count = DEMO_STEPS.length;

  return (
    <form
      ref={formRef}
      className="cf wz"
      data-dir={wizard.direction}
      action={formAction}
      onSubmit={(event) => wizard.onSubmit(event, onNext)}
      onKeyDown={(event) => wizard.onKeyDown(event, onNext)}
      aria-label="Demander une démonstration"
    >
      <WizardProgress steps={DEMO_STEPS} current={wizard.step} />

      <div {...step(0)}>
        <StepHead
          id={`${uid}-step0`}
          index={0}
          count={count}
          title={
            <>
              Quel logiciel <span className="whitespace-nowrap">voulez-vous</span> voir&#8239;?
            </>
          }
          level={level}
        />
        <ChoiceGroup
          id={`${uid}-product`}
          name="product"
          options={choices}
          variant="products"
          labelledBy={`${uid}-step0`}
          required
          defaultValue={values.product || initialProduct}
          onSelect={setProduct}
          error={errors.product}
          bind={bind}
        />
      </div>

      <div {...step(1)}>
        <StepHead
          id={`${uid}-step1`}
          index={1}
          count={count}
          title="Votre activité, en deux mots."
          lead="Pour préparer une démonstration qui ressemble à votre quotidien. Tout est facultatif ici."
          level={level}
        />
        <div className="cf-grid">
          <Shell id={`${uid}-organization`} label={questions?.organization ?? "Nom de votre structure"} error={errors.organization}>
            <input
              {...fieldAria(uid, "organization", errors.organization)}
              {...bind}
              className="cf-input"
              type="text"
              autoComplete="organization"
              enterKeyHint="next"
              maxLength={DEMO_LIMITS.organization.max}
              defaultValue={values.organization}
            />
          </Shell>
          <Shell id={`${uid}-city`} label="Ville ou quartier" error={errors.city}>
            <input
              {...fieldAria(uid, "city", errors.city)}
              {...bind}
              className="cf-input"
              type="text"
              autoComplete="address-level2"
              enterKeyHint="next"
              maxLength={DEMO_LIMITS.city.max}
              defaultValue={values.city}
            />
          </Shell>
        </div>
        {questions && (
          // Une clé par logiciel : changer de logiciel efface une taille qui ne le concerne plus.
          <ChoiceGroup
            key={product}
            id={`${uid}-size`}
            name="size"
            options={asChoices(questions.size.options)}
            variant="chips"
            legend={questions.size.label}
            defaultValue={values.size}
            error={errors.size}
            bind={bind}
          />
        )}
        <ChoiceGroup
          id={`${uid}-place`}
          name="place"
          options={PLACES}
          variant="chips"
          legend={"Où voulez-vous la voir\u202F?"}
          defaultValue={values.place}
          error={errors.place}
          bind={bind}
        />
        <ChoiceGroup
          id={`${uid}-slot`}
          name="slot"
          options={SLOTS}
          variant="chips"
          legend={"Quand êtes-vous disponible\u202F?"}
          defaultValue={values.slot}
          error={errors.slot}
          bind={bind}
        />
      </div>

      <div {...step(2)}>
        <StepHead id={`${uid}-step2`} index={2} count={count} title={"Comment vous joindre\u202F?"} level={level} />
        {recap && <Recap rows={demoRequestRows(recap, nameOf(recap.product))} onEdit={() => wizard.go(0)} />}
        <div className="cf-grid">
          <PersonFields uid={uid} values={values} errors={errors} bind={bind} wideEmail />
          <Shell
            id={`${uid}-message`}
            label={"Une question avant la démonstration\u202F?"}
            optional
            error={errors.message}
            wide
          >
            <textarea
              {...fieldAria(uid, "message", errors.message)}
              {...bind}
              className="cf-input cf-textarea cf-textarea--short"
              rows={2}
              maxLength={DEMO_LIMITS.message.max}
              defaultValue={values.message}
            />
          </Shell>
        </div>
        <ConsentField uid={uid} values={values} errors={errors} bind={bind} />
      </div>

      <BotTrap startedRef={startedRef} />

      {/* Envoi impossible : la demande, déjà rédigée, peut partir sur WhatsApp. */}
      {state.status === "error" && (
        <FormAlert
          message={state.message}
          draftHref={whatsappHref(demoWhatsappDraft(state.values, nameOf(state.values.product)))}
          alertRef={alertRef}
        />
      )}

      <WizardNav
        step={wizard.step}
        count={count}
        pending={pending}
        submitLabel="Demander ma démonstration"
        onBack={wizard.back}
        onNext={onNext}
      />

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </form>
  );
}
