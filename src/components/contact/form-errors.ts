"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";

export type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export type FieldBind = {
  onChange: (event: SyntheticEvent<Control>) => void;
  onBlur: (event: SyntheticEvent<Control>) => void;
  onInvalid: (event: SyntheticEvent<Control>) => void;
};

type FieldErrorsOptions<F extends string> = {
  fields: readonly F[];
  messageFor: (field: F, validity: ValidityState) => string | undefined;
  labels: Record<F, string>;
  /** Montre un champ invalide signalé par le navigateur : l'assistant affiche d'abord son étape. */
  reveal: (control: Control) => void;
};

/**
 * Les messages d'erreur d'un formulaire, d'après les règles natives de ses champs (required, type,
 * longueurs, motif) : l'erreur d'un champ s'affiche quand on le quitte après l'avoir modifié, et
 * s'efface dès qu'il est corrigé. Un envoi incomplet amène sur le premier champ à corriger, et
 * l'erreur apparue à la sortie d'un champ est annoncée aux lecteurs d'écran.
 */
export function useFieldErrors<F extends string>({ fields, messageFor, labels, reveal }: FieldErrorsOptions<F>) {
  const [errors, setErrors] = useState<Partial<Record<F, string>>>({});
  const [announcement, setAnnouncement] = useState("");
  const dirty = useRef(new Set<string>());
  const revealedThisRound = useRef(false);
  const announceTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(announceTimer.current), []);

  const isField = (name: string): name is F => (fields as readonly string[]).includes(name);

  const check = (control: Control) => {
    if (!isField(control.name)) return undefined;
    const field = control.name;
    const message = messageFor(field, control.validity);
    setErrors((previous) => (previous[field] === message ? previous : { ...previous, [field]: message }));
    return message;
  };

  const announce = (message: string) => {
    window.clearTimeout(announceTimer.current);
    setAnnouncement("");
    announceTimer.current = window.setTimeout(() => setAnnouncement(message), 500);
  };

  /** Saisie ou choix : le champ devient « modifié » ; s'il était en erreur, l'erreur disparaît dès qu'il est correct. */
  const onChange = (event: SyntheticEvent<Control>) => {
    const control = event.currentTarget;
    dirty.current.add(control.name);
    if (isField(control.name) && errors[control.name]) check(control);
  };

  /** Sortie d'un champ modifié : on le vérifie, et l'erreur est annoncée. */
  const onBlur = (event: SyntheticEvent<Control>) => {
    const control = event.currentTarget;
    if (!dirty.current.has(control.name)) return;
    const message = check(control);
    if (message && isField(control.name)) announce(`${labels[control.name]}. ${message}`);
  };

  /** Envoi incomplet : le navigateur signale chaque champ invalide ; nos messages remplacent ses bulles. */
  const onInvalid = (event: SyntheticEvent<Control>) => {
    event.preventDefault();
    const control = event.currentTarget;
    dirty.current.add(control.name);
    check(control);
    if (!revealedThisRound.current) {
      revealedThisRound.current = true;
      reveal(control);
      window.setTimeout(() => {
        revealedThisRound.current = false;
      }, 0);
    }
  };

  /** Vérifie d'un coup les champs d'une étape et renvoie le premier invalide (un groupe de boutons radio compte une fois). */
  const checkAll = (controls: Control[]): Control | null => {
    let first: Control | null = null;
    const seen = new Set<string>();
    for (const control of controls) {
      if (seen.has(control.name)) continue;
      seen.add(control.name);
      dirty.current.add(control.name);
      if (check(control) && !first) first = control;
    }
    return first;
  };

  const reset = () => {
    dirty.current.clear();
    setErrors({});
  };

  const bind: FieldBind = { onChange, onBlur, onInvalid };

  return { errors, setErrors, announcement, checkAll, reset, bind };
}
