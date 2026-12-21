import { boutikflow } from "./boutikflow";
import { ordivex } from "./ordivex";
import { smartschool } from "./smartschool";
import type { ProjectDetails } from "./types";

export type {
  DetailGroup,
  DetailModule,
  DetailNote,
  DetailPart,
  DetailPoint,
  DetailShot,
  DetailTable,
  FlowStep,
  ProjectDetails,
} from "./types";

/**
 * Les fiches détaillées, par adresse de réalisation (le « slug » de src/content/projects.ts),
 * chacune tirée de la brochure du produit (public/fiches/).
 */
const details: Partial<Record<string, ProjectDetails>> = { boutikflow, ordivex, smartschool };

export function projectDetails(slug: string): ProjectDetails | undefined {
  return details[slug];
}
