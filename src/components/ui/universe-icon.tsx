import type { Universe } from "@/content/universes";
import { AppIcon, AutoIcon, GestionIcon, MobileIcon, MotionIcon, WebIcon } from "./icons";

const ICONS: Record<Universe, () => React.JSX.Element> = {
  web: WebIcon,
  app: AppIcon,
  mobile: MobileIcon,
  gestion: GestionIcon,
  auto: AutoIcon,
  motion: MotionIcon,
};

/** L'icône d'un métier (décorative : le nom du métier est écrit à côté). */
export function UniverseIcon({ universe }: { universe: Universe }) {
  const Icon = ICONS[universe];
  return <Icon />;
}
