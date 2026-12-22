"use server";

import { projects } from "@/content/projects";
import { composeContactEmail } from "./contact-mail";
import { readValues, validateContact, type ContactState } from "./contact-schema";
import { deliverRequest, looksLikeBot } from "./delivery";

/**
 * Reçoit une demande de projet, la revérifie, puis la transmet (voir delivery.ts).
 * En cas d'échec, le formulaire propose de l'envoyer sur WhatsApp, déjà rédigée.
 */
export async function sendContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const id = Date.now();
  // À un robot, on répond comme si tout allait bien.
  if (looksLikeBot(formData, id)) return { status: "sent", id, delivered: true };

  const read = readValues(formData);
  // La référence vient d'un champ caché : seul le nom d'une vraie réalisation est retenu.
  const reference = projects.some((project) => project.name === read.reference) ? read.reference : "";
  const values = { ...read, reference };
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", id, values, errors };

  const receivedAt = new Date(id);
  const result = await deliverRequest(composeContactEmail(values, receivedAt), { type: "projet", ...values }, receivedAt);
  if (!result.ok) return { status: "error", id, values, message: result.message };
  return { status: "sent", id, delivered: result.delivered };
}
