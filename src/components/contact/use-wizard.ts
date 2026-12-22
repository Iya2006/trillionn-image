"use client";

import { useEffect, useEffectEvent, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { Control } from "./form-errors";

type FocusTarget = HTMLElement | "heading";

/** Amène un élément au milieu de l'écran, sauf s'il est déjà visible en entier sous l'en-tête fixe. */
function showInView(element: Element) {
  const { top, bottom } = element.getBoundingClientRect();
  const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  if (top < header || bottom > window.innerHeight) element.scrollIntoView({ block: "center" });
}

/**
 * Donne le focus à une réponse du serveur (confirmation, alerte) et l'amène à l'écran. Le focus ne suffit pas :
 * sur iPhone, la page ne défile pas jusqu'à un titre, et « Merci » resterait caché au-dessus de l'écran.
 */
export function focusAnswer(element: HTMLElement | null, area: Element | null | undefined = element) {
  element?.focus({ preventScroll: true });
  if (area) showInView(area);
}

/**
 * Place le focus sur un champ à corriger. Le message d'une liste de choix se trouve sous la liste : c'est lui
 * qu'on montre, alors que le navigateur remonterait au premier choix en le laissant hors de vue.
 */
function focusControl(control: HTMLElement) {
  const choices = control.matches("[type=radio]") ? control.closest(".wz-group") : null;
  control.focus({ preventScroll: choices !== null });
  // Le message n'est dans la page qu'au prochain affichage.
  if (choices) requestAnimationFrame(() => showInView(choices.querySelector(".cf-error") ?? control));
}

/** Place le focus sur un champ, par son nom (pour un groupe de boutons radio, sur le premier). */
export function focusField(form: HTMLFormElement | null, name: string) {
  const item = form?.elements.namedItem(name);
  const control = item instanceof RadioNodeList ? item[0] : item;
  if (control instanceof HTMLElement) focusControl(control);
}

/*
 * Chaque étape est aussi une entrée dans l'historique du navigateur : le bouton « précédent », ou le
 * geste « retour » d'un téléphone, recule d'une étape au lieu de quitter la page en perdant les réponses.
 * L'adresse ne change pas ; seul le numéro de l'étape est noté dans l'entrée, à côté de l'état de Next.js.
 */
const ENTRY = "wizardStep";

function entryStep(): number | undefined {
  const value: unknown = window.history.state?.[ENTRY];
  return typeof value === "number" ? value : undefined;
}

function markEntry(step: number, method: "pushState" | "replaceState") {
  window.history[method]({ ...window.history.state, [ENTRY]: step }, "");
}

/**
 * Un formulaire en plusieurs étapes, dans un seul <form>. Chaque étape est un bloc data-step="n" ; seule
 * l'étape active porte data-active, les autres sont masquées par la feuille de style (hors de la
 * tabulation et des lecteurs d'écran). Les champs restent dans la page : rien n'est perdu en revenant
 * en arrière, et l'envoi final transmet tout. Sans JavaScript, toutes les étapes s'affichent l'une sous
 * l'autre (@media (scripting: none)).
 * À chaque changement d'étape, le titre de la nouvelle étape reçoit le focus et le haut du formulaire
 * revient à l'écran s'il en était sorti.
 * « onLeave » est appelé juste avant de quitter une étape, quel que soit le chemin pris.
 */
export function useWizard(count: number, onLeave: (form: HTMLFormElement) => void) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"next" | "back" | undefined>(undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const pendingFocus = useRef<FocusTarget | null>(null);
  /** L'étape la plus avancée déjà atteinte : le bouton « suivant » du navigateur ne va pas au-delà. */
  const furthest = useRef(0);

  // Page rechargée, ou retrouvée en revenant d'une autre : l'assistant repart de la première étape.
  useEffect(() => {
    if (entryStep()) markEntry(0, "replaceState");
  }, []);

  // L'historique suit l'étape affichée.
  useEffect(() => {
    const entry = entryStep();
    const from = entry ?? 0;
    if (step > from) {
      // Le navigateur ne rétablit pas le défilement entre deux étapes : l'effet suivant place l'écran.
      window.history.scrollRestoration = "manual";
      if (entry === undefined) markEntry(0, "replaceState");
      for (let index = from + 1; index <= step; index += 1) markEntry(index, "pushState");
    } else if (step < from) {
      window.history.go(step - from);
    }
  }, [step]);

  useEffect(() => {
    const target = pendingFocus.current;
    const form = formRef.current;
    if (!target || !form) return;
    pendingFocus.current = null;
    if (target !== "heading") {
      focusControl(target);
      return;
    }
    form.querySelector<HTMLElement>(`[data-step="${step}"] [data-step-heading]`)?.focus({ preventScroll: true });
    // Sous l'en-tête fixe : la marge de défilement de la page (scroll-padding-top).
    const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (form.getBoundingClientRect().top < top - 1) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      form.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    }
  }, [step]);

  /** Affiche une étape ; son titre (ou le champ donné) reçoit le focus. */
  const go = (index: number, target: FocusTarget = "heading") => {
    if (index === step) {
      if (target !== "heading") focusControl(target);
      return;
    }
    if (formRef.current) onLeave(formRef.current);
    pendingFocus.current = target;
    furthest.current = Math.max(furthest.current, index);
    setDirection(index > step ? "next" : "back");
    setStep(index);
  };

  const onPopState = useEffectEvent((event: PopStateEvent) => {
    const entry: unknown = event.state?.[ENTRY];
    if (typeof entry === "number") go(Math.min(entry, furthest.current));
  });

  useEffect(() => {
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  /** Les champs d'une étape, dans l'ordre de la page. */
  const controlsOf = (index: number): Control[] => {
    const container = formRef.current?.querySelector(`[data-step="${index}"]`);
    if (!container) return [];
    return [...container.querySelectorAll<Control>("input, select, textarea")].filter(
      (control) => control.name !== "" && control.type !== "hidden" && !control.disabled,
    );
  };

  const stepOf = (element: Element) => {
    const value = element.closest<HTMLElement>("[data-step]")?.dataset.step;
    return value === undefined ? step : Number(value);
  };

  /** Montre un champ, en affichant d'abord son étape s'il le faut. */
  const reveal = (control: HTMLElement) => go(stepOf(control), control);

  /** Étape suivante si les champs de celle-ci sont valides ; sinon, le premier à corriger reçoit le focus. */
  const next = (checkAll: (controls: Control[]) => Control | null) => {
    const invalid = checkAll(controlsOf(step));
    if (invalid) focusControl(invalid);
    else go(Math.min(step + 1, count - 1));
  };

  const back = () => go(Math.max(step - 1, 0));

  /** Entrée dans un champ avant la dernière étape : on passe à l'étape suivante au lieu d'envoyer. */
  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>, onNext: () => void) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing || step >= count - 1) return;
    if (!(event.target instanceof HTMLInputElement)) return;
    event.preventDefault();
    onNext();
  };

  /** Un envoi avant la dernière étape devient un passage à l'étape suivante. */
  const onSubmit = (event: FormEvent<HTMLFormElement>, onNext: () => void) => {
    if (step >= count - 1) return;
    event.preventDefault();
    onNext();
  };

  /** Nouvelle demande après un envoi : tout repart de la première étape. */
  const reset = () => {
    pendingFocus.current = null;
    furthest.current = 0;
    setDirection(undefined);
    setStep(0);
  };

  return { step, setStep, direction, formRef, go, next, back, reveal, onKeyDown, onSubmit, reset };
}
