import { X_POINTS } from "@/components/brand/x-mark";
import { sparkle } from "@/lib/shapes";

/** Centre du X, dans son cadre de 208 × 174 : là où brille l'étincelle du logo. */
const CX = 104;
const CY = 87;

/**
 * L'éclipse de la page « introuvable » : l'étincelle du logo quitte le devant du X, passe derrière lui
 * et ne se devine plus qu'à sa lumière, par les quatre creux du X. L'entrée (not-found.css) joue une fois.
 */
export function Eclipse() {
  return (
    <svg className="nf-eclipse" viewBox="-96 -113 400 400" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="nf-halo">
          <stop offset="0" stopColor="#fff3d3" stopOpacity="0.95" />
          <stop offset="0.18" stopColor="#ffc24d" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#f5b443" stopOpacity="0.2" />
          <stop offset="0.75" stopColor="#f5b443" stopOpacity="0.05" />
          <stop offset="1" stopColor="#f5b443" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nf-star">
          <stop offset="0.3" stopColor="#fffaf0" />
          <stop offset="0.55" stopColor="#ffe3a3" />
          <stop offset="1" stopColor="#f5b443" stopOpacity="0.5" />
        </radialGradient>
        {/* La lumière borde le X : vive près des creux, éteinte au bout des branches. */}
        <radialGradient id="nf-rim" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="138">
          <stop offset="0.25" stopColor="#fff3d3" />
          <stop offset="0.55" stopColor="#ffc24d" />
          <stop offset="1" stopColor="#f5b443" stopOpacity="0.15" />
        </radialGradient>
        <linearGradient id="nf-x" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#12212e" />
          <stop offset="0.5" stopColor="#050c12" />
          <stop offset="1" stopColor="#12212e" />
        </linearGradient>
        <radialGradient id="nf-core">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.18" stopColor="#ffe3a3" />
          <stop offset="0.45" stopColor="#f5b443" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f5b443" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className="nf-halo" cx={CX} cy={CY} r="200" fill="url(#nf-halo)" />
      <path className="nf-star" d={sparkle(CX, CY, 188)} fill="url(#nf-star)" />
      <g strokeLinejoin="round">
        {/* Le X recouvre la moitié intérieure du liseré : il ne reste que la lumière autour. */}
        <g className="nf-rim" stroke="url(#nf-rim)" fill="none">
          <polygon points={X_POINTS} strokeWidth="11" opacity="0.18" />
          <polygon points={X_POINTS} strokeWidth="3" />
        </g>
        <polygon points={X_POINTS} fill="url(#nf-x)" />
      </g>
      <circle className="nf-spark" cx={CX} cy={CY} r="24" fill="url(#nf-core)" />
    </svg>
  );
}
