import type { CSSProperties } from "react";

/** Style React qui accepte aussi des propriétés personnalisées CSS (--nom). */
export type StyleWithVars = CSSProperties & { [key: `--${string}`]: string | number };
