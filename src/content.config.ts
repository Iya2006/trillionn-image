import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * SERVICES — un fichier Markdown par service dans src/content/services/.
 * Le nom du fichier devient l'adresse : sites-web.md → /services/sites-web/
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    /** Ligne courte affichée dans les listes. */
    short: z.string(),
    /** Accroche de la page du service. */
    tagline: z.string(),
    intro: z.string(),
    glyph: z.enum(['web', 'webapp', 'mobile', 'gestion', 'motion']),
    tags: z.array(z.string()).default([]),
    seoTitle: z.string(),
    seoDescription: z.string(),
    /** Prix et délai : laissés vides tant qu'ils ne sont pas validés (non affichés). */
    priceFrom: z.string().optional(),
    duration: z.string().optional(),
    situations: z.array(z.object({ title: z.string(), text: z.string() })),
    deliverables: z.array(z.string()),
    steps: z.array(z.object({ title: z.string(), text: z.string() })).length(4),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

/**
 * RÉALISATIONS — un fichier Markdown par projet dans src/content/projects/.
 * Le texte sous l'en-tête (---) forme le récit du projet.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Type de projet, ex. « Logiciel de gestion ». */
    category: z.string(),
    client: z.string().optional(),
    year: z.number().optional(),
    /** Identifiants des services concernés (noms de fichiers de src/content/services). */
    services: z.array(z.string()).default([]),
    /** Le problème résolu, en une phrase. */
    headline: z.string(),
    summary: z.string(),
    /** Illustration générée tant qu'il n'y a pas de capture : pharmacie | ecole | ventes | abstrait. */
    cover: z.enum(['pharmacie', 'ecole', 'ventes', 'abstrait']).default('abstrait'),
    /** Capture d'écran ou visuel réel (chemin dans /public). Remplace l'illustration. */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Vidéo de présentation (chemin dans /public) et son image d'attente. */
    video: z.string().optional(),
    videoPoster: z.string().optional(),
    url: z.url().optional(),
    deliverables: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    testimonial: z.object({ quote: z.string(), author: z.string(), role: z.string().optional() }).optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    /** true = fiche provisoire : un bandeau le signale sur la page. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { services, projects };
