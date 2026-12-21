/**
 * Le X de TrillionX en vectoriel, redessiné d'après le logo :
 * silhouette en dégradé et étincelle dorée au centre.
 * `id` doit être unique dans la page (il nomme les dégradés).
 */
/** Silhouette du X, dans un cadre de 208 × 174. */
export const X_POINTS = "0,0 65,0 104,46 143,0 208,0 139,87 208,174 143,174 104,128 65,174 0,174 69,87";

type XMarkProps = {
  id: string;
  tone?: "ink" | "light";
  className?: string;
  title?: string;
};

export function XMark({ id, tone = "ink", className, title }: XMarkProps) {
  const [edge, middle] = tone === "light" ? ["#ffffff", "#d9e2ea"] : ["#172736", "#0a141d"];

  return (
    <svg
      viewBox="0 0 208 174"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={edge} />
          <stop offset="0.55" stopColor={middle} />
          <stop offset="1" stopColor={edge} />
        </linearGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.18" stopColor="#ffe3a3" />
          <stop offset="0.45" stopColor="#f5b443" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f5b443" stopOpacity="0" />
        </radialGradient>
      </defs>
      <polygon points={X_POINTS} fill={`url(#${id}-fill)`} />
      <circle cx="104" cy="87" r="24" fill={`url(#${id}-core)`} />
      <circle cx="104" cy="87" r="4" fill="#fffaf0" />
    </svg>
  );
}
