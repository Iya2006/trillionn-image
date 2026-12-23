import { X_POINTS } from "@/components/brand/x-mark";

/** Centre du X, dans son cadre de 208 × 174. */
const CX = 104;
const CY = 87;

/**
 * L'éclipse de la page « introuvable » : la lumière est passée derrière le X du logo et ne se devine
 * plus que par ses quatre creux, dans les bleus de la marque. L'entrée (not-found.css) joue une fois.
 */
export function Eclipse() {
  return (
    <svg className="nf-eclipse" viewBox="-96 -113 400 400" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="nf-halo">
          <stop offset="0" stopColor="#dfe6ff" />
          <stop offset="0.2" stopColor="#8ea5ff" stopOpacity="0.85" />
          <stop offset="0.45" stopColor="#2f55f0" stopOpacity="0.6" />
          <stop offset="0.72" stopColor="#2448e0" stopOpacity="0.22" />
          <stop offset="1" stopColor="#2448e0" stopOpacity="0" />
        </radialGradient>
        {/* La lumière borde le X : vive près des creux, éteinte au bout des branches. */}
        <radialGradient id="nf-rim" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="138">
          <stop offset="0.25" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#b4c3ff" />
          <stop offset="1" stopColor="#4a6cf4" stopOpacity="0.2" />
        </radialGradient>
      </defs>

      <circle className="nf-halo" cx={CX} cy={CY} r="200" fill="url(#nf-halo)" />
      <g strokeLinejoin="round">
        {/* Le X recouvre la moitié intérieure du liseré : il ne reste que la lumière autour. */}
        <polygon className="nf-rim" points={X_POINTS} stroke="url(#nf-rim)" strokeWidth="3.5" fill="none" />
        <polygon points={X_POINTS} fill="var(--abysse)" />
      </g>
    </svg>
  );
}
