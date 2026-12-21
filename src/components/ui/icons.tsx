/**
 * Petites icônes d'interface, dessinées sur une grille de 16 × 16.
 * Décoratives : le texte du bouton ou du lien qui les porte dit déjà ce qu'elles montrent.
 */

const iconProps = {
  viewBox: "0 0 16 16",
  "aria-hidden": true,
  focusable: false,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Flèche qui part vers le haut et la droite : « on y va ». */
export function ArrowUpRightIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg {...iconProps} fill="currentColor" stroke="none">
      <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z" />
    </svg>
  );
}

export function PauseIcon() {
  return (
    <svg {...iconProps} fill="currentColor" stroke="none">
      <rect x="3.5" y="3" width="3" height="10" rx="1" />
      <rect x="9.5" y="3" width="3" height="10" rx="1" />
    </svg>
  );
}

/** Coche : « c'est prévu ». */
export function CheckIcon() {
  return (
    <svg {...iconProps}>
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

/** Croix de fermeture. */
export function CloseIcon() {
  return (
    <svg {...iconProps}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}

/** Étincelle à quatre branches, celle du cœur du X. */
export function SparkIcon() {
  return (
    <svg {...iconProps} fill="currentColor" stroke="none">
      <path d="M8 1C8.5 5.5 10.5 7.5 15 8C10.5 8.5 8.5 10.5 8 15C7.5 10.5 5.5 8.5 1 8C5.5 7.5 7.5 5.5 8 1Z" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg {...iconProps}>
      <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** Flèche qui descend dans un plateau : « télécharger ». */
export function DownloadIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8 2.5v7.5M4.75 6.75 8 10l3.25-3.25M2.75 11v1.5c0 .55.45 1 1 1h8.5c.55 0 1-.45 1-1V11" />
    </svg>
  );
}

/* ---------- Métiers ---------- */

/** Sites web : une fenêtre de navigateur. */
export function WebIcon() {
  return (
    <svg {...iconProps}>
      <rect x="1.8" y="2.6" width="12.4" height="10.8" rx="2.2" />
      <path d="M1.8 6.1h12.4M5.6 9.3l-1.3 1.2 1.3 1.2M10.4 9.3l1.3 1.2-1.3 1.2" />
    </svg>
  );
}

/** Applications web : un tableau de bord en quatre panneaux. */
export function AppIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="2" width="5.2" height="6.4" rx="1.4" />
      <rect x="8.8" y="2" width="5.2" height="3.8" rx="1.4" />
      <rect x="8.8" y="7.4" width="5.2" height="6.6" rx="1.4" />
      <rect x="2" y="10" width="5.2" height="4" rx="1.4" />
    </svg>
  );
}

/** Applications mobiles : un téléphone. */
export function MobileIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="1.5" width="8" height="13" rx="2.2" />
      <path d="M7 12h2" />
    </svg>
  );
}

/** Logiciels de gestion : des barres qui montent. */
export function GestionIcon() {
  return (
    <svg {...iconProps}>
      <path d="M2.2 13.6h11.6M4.6 11.2V8.2M8 11.2V4.4M11.4 11.2V6.6" />
    </svg>
  );
}

/** Automatisation : l'éclair, le travail qui se fait tout seul. */
export function AutoIcon() {
  return (
    <svg {...iconProps}>
      <path d="M9.1 1.8 3.6 9.1h4.1l-.8 5.1 5.5-7.3H8.3l.8-5.1Z" />
    </svg>
  );
}

/** Motion design : la lecture. */
export function MotionIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="8" cy="8" r="6.2" />
      <path d="M6.9 5.9v4.2L10.2 8 6.9 5.9Z" fill="currentColor" />
    </svg>
  );
}

/* ---------- Contact ---------- */

export function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="1.8" y="3.2" width="12.4" height="9.6" rx="2" />
      <path d="m2.6 4.6 5.4 4 5.4-4" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M5.2 2.2H3.7a1.4 1.4 0 0 0-1.4 1.5 10.7 10.7 0 0 0 10 10 1.4 1.4 0 0 0 1.5-1.4v-1.5a1 1 0 0 0-.8-1l-2-.5a1 1 0 0 0-1 .3l-.8.8a7.8 7.8 0 0 1-3.6-3.6l.8-.8a1 1 0 0 0 .3-1l-.5-2a1 1 0 0 0-1-.8Z" />
    </svg>
  );
}

/** Une bulle de conversation, pour WhatsApp et les messages. */
export function ChatIcon() {
  return (
    <svg {...iconProps}>
      <path d="M2.4 13.6l.9-2.9a5.7 5.7 0 1 1 2.1 2.1l-3 .8Z" />
      <path d="M6 7.2h4M6 9.4h2.6" />
    </svg>
  );
}

export function CopyIcon() {
  return (
    <svg {...iconProps}>
      <rect x="5.4" y="5.4" width="8.4" height="8.4" rx="1.8" />
      <path d="M10.6 5.4V3.8a1.6 1.6 0 0 0-1.6-1.6H3.8a1.6 1.6 0 0 0-1.6 1.6V9a1.6 1.6 0 0 0 1.6 1.6h1.6" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8 14.3s4.7-4.2 4.7-7.7a4.7 4.7 0 1 0-9.4 0c0 3.5 4.7 7.7 4.7 7.7Z" />
      <circle cx="8" cy="6.6" r="1.6" />
    </svg>
  );
}

/** Point d'exclamation dans un cercle : « à corriger ». */
export function AlertIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="8" cy="8" r="6.2" />
      <path d="M8 4.8v3.6" />
      <circle cx="8" cy="11" r="0.5" fill="currentColor" />
    </svg>
  );
}

/** Cercle qui tourne pendant un envoi (l'animation vient de la feuille de style). */
export function SpinnerIcon() {
  return (
    <svg {...iconProps} className="spinner">
      <path d="M8 1.8a6.2 6.2 0 1 1-6.2 6.2" />
    </svg>
  );
}
