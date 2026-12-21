import type { Universe } from "@/content/universes";
import { AppArt } from "./arts/app-art";
import { AutoArt } from "./arts/auto-art";
import { GestionArt } from "./arts/gestion-art";
import { MobileArt } from "./arts/mobile-art";
import { MotionArt } from "./arts/motion-art";
import { WebArt } from "./arts/web-art";

const ARTS: Record<Universe, () => React.JSX.Element> = {
  web: WebArt,
  app: AppArt,
  mobile: MobileArt,
  gestion: GestionArt,
  auto: AutoArt,
  motion: MotionArt,
};

/** L'illustration animée d'un métier (décorative), celle de sa carte sur l'accueil. */
export function ServiceArt({ universe }: { universe: Universe }) {
  const Art = ARTS[universe];
  return <Art />;
}
