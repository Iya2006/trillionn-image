"use client";

import { useSyncExternalStore } from "react";

/**
 * Préférence « animations en pause », partagée par toutes les animations continues
 * (critère WCAG 2.2.2) et mémorisée d'une visite à l'autre.
 */
const STORAGE_KEY = "trillionx:animations";

type Listener = () => void;

const listeners = new Set<Listener>();
let cached: boolean | null = null;

function read(): boolean {
  if (cached !== null) return cached;
  try {
    cached = window.localStorage.getItem(STORAGE_KEY) === "paused";
  } catch {
    cached = false;
  }
  return cached;
}

export const motionStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      cached = event.newValue === "paused";
      listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  isPaused: read,
  setPaused(paused: boolean) {
    cached = paused;
    try {
      window.localStorage.setItem(STORAGE_KEY, paused ? "paused" : "playing");
    } catch {
      // Stockage indisponible (navigation privée stricte) : la préférence vaut pour cette visite.
    }
    listeners.forEach((listener) => listener());
  },
};

export function useMotionPaused(): boolean {
  return useSyncExternalStore(motionStore.subscribe, motionStore.isPaused, () => false);
}
