"use server";

import { projects } from "@/content/projects";
import { composeDemoEmail } from "./contact-mail";
import { deliverRequest, looksLikeBot } from "./delivery";
import { readDemoValues, validateDemo, type DemoState } from "./demo-schema";

/**
 * Reçoit une demande de démonstration, la revérifie, puis la transmet (voir delivery.ts).
 * En cas d'échec, le formulaire propose de l'envoyer sur WhatsApp, déjà rédigée.
 */
export async function sendDemo(_previous: DemoState, formData: FormData): Promise<DemoState> {
  const id = Date.now();
  const values = readDemoValues(formData);
  // À un robot, on répond comme si tout allait bien.
  if (looksLikeBot(formData, id)) return { status: "sent", id, delivered: true, product: values.product };

  const errors = validateDemo(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", id, values, errors };

  const product = projects.find((project) => project.slug === values.product)?.name ?? values.product;
  const receivedAt = new Date(id);
  const result = await deliverRequest(
    composeDemoEmail(values, product, receivedAt),
    { type: "demonstration", ...values, product },
    receivedAt,
  );
  if (!result.ok) return { status: "error", id, values, message: result.message };
  return { status: "sent", id, delivered: result.delivered, product: values.product };
}
