"use client";

import { motionStore, useMotionPaused } from "./motion-store";

/** Met en pause ou relance toutes les animations continues du site. */
export function PauseButton({ className = "" }: { className?: string }) {
  const paused = useMotionPaused();

  return (
    <button
      type="button"
      className={`pause-btn ${className}`}
      onClick={() => motionStore.setPaused(!paused)}
      aria-label={paused ? "Reprendre les animations" : "Pause des animations"}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="pause-btn-icon">
        {paused ? (
          <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z" />
        ) : (
          <>
            <rect x="3.5" y="3" width="3" height="10" rx="1" />
            <rect x="9.5" y="3" width="3" height="10" rx="1" />
          </>
        )}
      </svg>
      <span>{paused ? "Reprendre" : "Pause"}</span>
    </button>
  );
}
