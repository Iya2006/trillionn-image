"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";

/** Copie un texte (l'adresse e-mail) dans le presse-papiers, et le confirme sur place. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copie refusée (page non sécurisée, permission) : l'adresse reste affichée et sélectionnable.
    }
  };

  return (
    <>
      <button type="button" className="ct-copy" onClick={copy} aria-label={label}>
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span aria-hidden="true">{copied ? "Copié" : "Copier"}</span>
      </button>
      <span className="sr-only" role="status">
        {copied ? "Adresse copiée" : ""}
      </span>
    </>
  );
}
