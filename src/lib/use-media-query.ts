"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Suit une requête média sans effet de bord au rendu.
 * `serverValue` est la valeur supposée pendant le rendu serveur et l'hydratation.
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}
